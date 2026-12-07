const { randomUUID } = require('node:crypto')
const LEASE_MS = 210000
const MAX_ATTEMPTS = 3

async function createInitialPlan(input) {
  const { generateInterviewReport } = require('./intelligence.service')
  const result = await generateInterviewReport(input, {mode:'rules'})
  const enabled = process.env.AI_MODE === 'ollama'
  return {...result, intelligence:{...result.intelligence,
    status: enabled ? 'pending' : 'disabled', attempts:0,
    notice: enabled ? 'Initial keyword analysis is ready. Generate contextual AI questions when you are ready.' : 'Keyword analysis only; local model is not enabled.'}}
}

function createEnrichController({Report, generate, enabled=()=>process.env.AI_MODE==='ollama', now=Date.now, uuid=randomUUID}) {
  return async function enrich(req,res) {
    const id = req.params.interviewId
    if (!/^[a-f0-9]{24}$/i.test(id)) return res.status(400).json({message:'Invalid plan ID.'})
    const owner = {_id:id,user:req.user.id}
    const found = await Report.findOne(owner)
    if (!found) return res.status(404).json({message:'Plan not found.'})
    const meta = found.intelligence || {}
    if (meta.mode==='ollama' || meta.status==='ready') return res.status(200).json({interviewReport:found,reused:true})
    if (!enabled() || !['pending','running','failed'].includes(meta.status)) return res.status(409).json({message:'AI enrichment is not enabled for this plan. Create a new plan with local AI enabled.'})
    const started = now(), token = uuid()
    const claimed = await Report.findOneAndUpdate({...owner,'intelligence.attempts':{$lt:MAX_ATTEMPTS},$or:[
      {'intelligence.status':'pending'}, {'intelligence.status':'failed'},
      {'intelligence.status':'running','intelligence.leaseUntil':{$lte:started}}
    ]},{$set:{'intelligence.status':'running','intelligence.leaseUntil':started+LEASE_MS,'intelligence.runToken':token,'intelligence.notice':'Generating contextual questions. Initial keyword analysis remains available.'},$inc:{'intelligence.attempts':1}},{new:true})
    if (!claimed) {
      const current = await Report.findOne(owner)
      if (!current) return res.status(404).json({message:'Plan not found.'})
      return res.status(200).json({interviewReport:current,reused:true})
    }
    const claimedMeta = claimed.intelligence
    let result
    try { result = await generate({resume:claimed.resume||'',selfDescription:claimed.selfDescription||'',jobDescription:claimed.jobDescription||''},{mode:'ollama'}) } catch { result=null }
    const ok = result?.intelligence?.mode === 'ollama'
    const nextMeta = {...(ok ? result.intelligence : claimedMeta),status:ok?'ready':'failed',attempts:claimedMeta.attempts,elapsedMs:Math.max(0,now()-started),notice:ok?result.intelligence.notice:'AI generation did not finish successfully. Initial keyword analysis remains available. You can retry if attempts remain.'}
    delete nextMeta.runToken; delete nextMeta.leaseUntil
    const changes = {intelligence:nextMeta}
    if (ok) for (const key of ['title','technicalQuestions','behavioralQuestions','preparationPlan']) changes[key]=result[key]
    // The run token prevents a late, expired request overwriting a newer result.
    const saved = await Report.findOneAndUpdate({...owner,'intelligence.runToken':token,'intelligence.status':'running'},{$set:changes},{new:true,runValidators:true})
    const current = saved || await Report.findOne(owner)
    if (!current) return res.status(404).json({message:'Plan not found.'})
    return res.status(200).json({interviewReport:current,reused:false})
  }
}
module.exports={createInitialPlan,createEnrichController,LEASE_MS,MAX_ATTEMPTS}
