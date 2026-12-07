import { useEffect, useState } from 'react'
import { enrichInterviewPlan, getInterviewReportById } from '../services/interview.api'

export default function PlanGeneration({report,onUpdate}) {
  const id=report._id, intel=report.intelligence||{}, status=intel.status
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[clock,setClock]=useState(Date.now())
  useEffect(()=>{
    if(status!=='running')return
    let live=true
    const poll=async()=>{setClock(Date.now());try{const d=await getInterviewReportById(id);if(live&&d.interviewReport)onUpdate(d.interviewReport)}catch{/* a later poll can recover */}}
    const timer=setInterval(poll,4000)
    return()=>{live=false;clearInterval(timer)}
  },[id,status,onUpdate])
  async function start(){
    setBusy(true);setError('')
    try{const d=await enrichInterviewPlan(id);if(d.interviewReport)onUpdate(d.interviewReport)}
    catch(e){setError(e.response?.data?.message||'Connection interrupted. Reopen the plan to check its saved status.');try{const d=await getInterviewReportById(id);if(d.interviewReport)onUpdate(d.interviewReport)}catch{}}
    finally{setBusy(false)}
  }
  if(!status||status==='disabled')return null
  const expired=status==='running'&&Number(intel.leaseUntil||0)<=clock
  const working=busy||(status==='running'&&!expired)
  const ready=status==='ready'
  const exhausted=(intel.attempts||0)>=3
  return <section className="studio-panel generation-panel" aria-label="AI generation status">
    <div className="panel-heading"><div><div className="eyebrow">INTELLIGENCE PIPELINE / 02</div><h2>{ready?'Contextual plan ready':working?'Generating your AI plan':status==='failed'?'AI generation needs a retry':expired?'Previous request interrupted':'Initial analysis ready'}</h2></div><span className="studio-pill">{ready?'AI complete':working?'Model running':status==='failed'?'Fallback available':'Keyword analysis'}</span></div>
    <div className="generation-steps"><span className="generation-done">✓ Skill analysis</span><span className={ready?'generation-done':working?'generation-active':''}>{ready?'✓':working?'●':'○'} Contextual questions</span><span className={ready?'generation-done':''}>{ready?'✓':'○'} Saved AI plan</span></div>
    {working&&<div className="generation-track" role="progressbar" aria-label="AI generation in progress"><span/></div>}
    <p className="studio-muted">{ready?`Model: ${intel.model || 'local LLM'}${Number.isFinite(intel.elapsedMs)?' · '+(intel.elapsedMs/1000).toFixed(1)+' seconds':''}. Saved with this report.`:working?'You can review your skills and reference context while the model works. Practice tasks will reset when the new questions arrive.':exhausted?'This plan has reached its three generation attempts. The initial analysis is still available.':'Generate tailored questions and answer guidance using your local model. Initial analysis is available now; practice progress will reset when the AI plan arrives.'}</p>
    {!ready&&<button className="studio-primary" disabled={working||exhausted} onClick={start}>{working?'Generating…':status==='failed'||expired?'Retry AI generation':'Generate contextual AI plan ↗'}</button>}
    {error&&<p className="studio-error" role="alert">{error}</p>}
  </section>
}
