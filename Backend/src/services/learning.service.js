const {createHash}=require('node:crypto')
const MAX_SESSIONS=100
function roadmap(report){return (report.preparationPlan||[]).map((d,i)=>({day:d.day,focus:d.focus,tasks:(d.tasks||[]).map((text,j)=>({text,key:createHash('sha256').update(JSON.stringify([i,j,d.day,d.focus,text])).digest('hex')}))}))}
function progress(report){const days=roadmap(report),keys=new Set(days.flatMap(d=>d.tasks.map(t=>t.key))),completed=[...new Set(report.roadmapCompleted||[])].filter(k=>keys.has(k));return {days,completed,total:keys.size}}
function summarize(sessions,now=new Date()){
 const days=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setUTCDate(d.getUTCDate()-6+i);return {date:d.toISOString().slice(0,10),answers:0}}),byDate=new Map(days.map(d=>[d.date,d]));let answers=0,complete=0;const modes={technical:0,behavioral:0},notes=[]
 for(const s of sessions){if(s.status==='complete')complete++;for(const t of s.turns||[]){answers++;if(s.mode in modes)modes[s.mode]++;const d=new Date(t.createdAt);if(!Number.isNaN(+d)){const day=byDate.get(d.toISOString().slice(0,10));if(day)day.answers++}if(t.feedback?.improvement)notes.push({question:t.question,improvement:t.feedback.improvement,createdAt:t.createdAt,mode:s.mode})}}
 notes.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));return {sessions:sessions.length,complete,answers,modes,days,notes:notes.slice(0,5),limited:sessions.length===MAX_SESSIONS}
}
function handlers({Report,Session,now=()=>new Date()}){
 const owner=req=>({_id:req.params.interviewId,user:req.user.id})
 const valid=req=>/^[a-f0-9]{24}$/i.test(req.params.interviewId)
 async function get(req,res){if(!valid(req))return res.status(400).json({message:'Invalid plan ID.'});const report=await Report.findOne(owner(req));if(!report)return res.status(404).json({message:'Plan not found.'});const sessions=await Session.find({user:req.user.id}).sort({updatedAt:-1}).limit(MAX_SESSIONS).select('mode status turns.question turns.createdAt turns.feedback.improvement').lean();return res.json({roadmap:progress(report),analytics:summarize(sessions,now())})}
 async function task(req,res){if(!valid(req))return res.status(400).json({message:'Invalid plan ID.'});const {key,completed}=req.body||{};if(typeof key!=='string'||!(/^[a-f0-9]{64}$/.test(key))||typeof completed!=='boolean')return res.status(400).json({message:'Invalid task update.'});const report=await Report.findOne(owner(req));if(!report)return res.status(404).json({message:'Plan not found.'});if(!roadmap(report).some(d=>d.tasks.some(t=>t.key===key)))return res.status(409).json({message:'Roadmap changed. Reload before updating.'});const saved=await Report.findOneAndUpdate({...owner(req),updatedAt:report.updatedAt},completed?{$addToSet:{roadmapCompleted:key}}:{$pull:{roadmapCompleted:key}},{new:true});if(!saved)return res.status(409).json({message:'Plan changed. Reload and retry.'});return res.json({roadmap:progress(saved)})}
 return {get,task}
}
module.exports={roadmap,progress,summarize,handlers}
