// R06.2: lokaler Renderer-Adapter, keine Provider-Ausführung oder neue Authority.
import {createHash} from 'node:crypto';
export const LIMITS=Object.freeze({title:80,extended:1000,style:1000,lyrics:5000,taste:2000});
// Creator-bestätigte Präferenzen: keine automatische Freigabe und keine festen Track-Schablonen.
export const CREATOR_PROFILE=Object.freeze({modelName:'666SD_ PsyTrance',mode:'custom',maxMode:true,variety:0,tasteMode:'OFF',durationMin:350,durationMax:360,durationStrict:false});
export function preferredDraft(discovery){
 const models=Array.isArray(discovery?.models)?discovery.models:[];
 const model=models.find(m=>m?.name===CREATOR_PROFILE.modelName&&m.can_use===true&&typeof m.id==='string'&&m.id.trim());
 return {mode:'custom',modelId:model?.id??null,discoveryRevision:discovery?.revision??null,maxMode:true,variety:0,tasteMode:'OFF',duration:355,durationStrict:false,providerExecution:false};
}
// Consume a track-specific time plan from native musical intelligence, never infer lyrics from character count.
export function assessDurationBalance(plan,target,sourceRevision){
 const issues=[];
 if(!plan||plan.sourceRevision!==sourceRevision||plan.targetSeconds!==target||!Number.isFinite(plan.bpm)||plan.bpm<=0||!Array.isArray(plan.sections)||!plan.sections.length)return {status:'HOLD',issues:['DURATION_PLAN_REQUIRED'],estimatedSeconds:null};
 let bars=0,lastVoiceEnd=0,totalVoice=0;
 for(const section of plan.sections){
  if(!section||!Number.isFinite(section.bars)||section.bars<=0||!Number.isFinite(section.vocalSeconds)||section.vocalSeconds<0||typeof section.purpose!=='string'||!section.purpose.trim()){issues.push('SECTION_EVIDENCE');continue;}
  const seconds=section.bars*240/plan.bpm;
  if(section.vocalSeconds>seconds)issues.push('VOCAL_OVERFLOW');
  if(section.vocalSeconds>0)lastVoiceEnd=(bars+section.bars)*240/plan.bpm;
  totalVoice+=section.vocalSeconds;bars+=section.bars;
 }
 const estimatedSeconds=bars*240/plan.bpm;
 if(Math.abs(estimatedSeconds-target)>240/plan.bpm*4)issues.push('TARGET_ALIGNMENT_REVIEW');
 if(!Number.isFinite(plan.outroReserveSeconds)||plan.outroReserveSeconds<=0||estimatedSeconds-lastVoiceEnd+1e-8<plan.outroReserveSeconds)issues.push('ENDING_RESERVE');
 for(const k of ['lyricDensity','delivery','repetition','instrumentalDevelopment','semanticCompleteness','underfillRisk','overfillRisk'])if(typeof plan[k]!=='string'||!plan[k].trim())issues.push('EVIDENCE_'+k);
 return {status:issues.length?'HOLD':'PLAN_COHERENT',issues,estimatedSeconds,totalVoice,lastVoiceEnd,providerExecution:false};
}
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
export function inspect(d,discovery){
 const errors=[],warnings=[],counts={};
 if(!d||typeof d!=='object')return {status:'HOLD',errors:['DRAFT_REQUIRED']};
 for(const [k,n] of Object.entries(LIMITS)){const v=d[k]??'';if(typeof v!=='string'){errors.push('TYPE_'+k);continue;}counts[k]=v.length;if(v.length>n)errors.push('LIMIT_'+k);}
 for(const k of ['title','extended','style','lyrics'])if(typeof d[k]!=='string'||!d[k].trim())errors.push('REQUIRED_'+k);
 if(typeof d.title==='string'&&!/^[A-Za-z0-9]+(?:(?: +| *- *)[A-Za-z0-9]+)*$/.test(d.title))errors.push('TITLE_CHARACTERS');
 if(d.mode!=='custom')errors.push('CUSTOM_REQUIRED');
 if(!discovery?.revision||d.discoveryRevision!==discovery.revision)errors.push('DISCOVERY_STALE');
 if(!Array.isArray(discovery?.models)||!discovery.models.some(m=>typeof d.modelId==='string'&&d.modelId.length>0&&m?.id===d.modelId&&m?.can_use===true))errors.push('MODEL_NOT_VERIFIED');
 for(const k of ['weirdness','styleInfluence']){if(!Number.isInteger(d[k])||d[k]<0||d[k]>100)errors.push('RANGE_'+k);else if(d[k]>=86){warnings.push('CRITICAL_'+k);if(d[k]>86&&(typeof d.reasons?.[k]!=='string'||!d.reasons[k].trim()))errors.push('REASON_'+k);}}
 if(!Number.isInteger(d.variety)||d.variety<0||d.variety>4)errors.push('VARIETY_RANGE');
 if(!['ON','OFF'].includes(d.tasteMode))errors.push('TASTE_DECISION');
 if(d.variety!==1&&d.tasteMode==='ON')errors.push('VARIETY_TASTE_CONFLICT');
 if(d.tasteMode==='ON')errors.push('TASTE_MANUAL_ROUTE_REQUIRED');
 if(d.tasteMode==='OFF'&&d.taste)errors.push('UNEXPECTED_TASTE');
 if(!Number.isInteger(d.duration)||d.duration<15||d.duration>360)errors.push('DURATION_RANGE');
 if(d.durationStrict!==false)errors.push('ENDING_PROTECTION_REQUIRED');
 // Der musikalische Befund kommt aus Track Design; dieses Modul erfindet keine Semantik.
 for(const k of ['motor','relations','pressure','ending','drift','functionalEmoji','durationBalance']){
 const e=d.audit?.[k];if(e?.status!=='PASS'||typeof e.evidence!=='string'||!e.evidence.trim())errors.push('AUDIT_'+k);
 }
 if(d.audit?.sourceRevision!==d.sourceRevision||!d.sourceRevision)errors.push('AUDIT_SOURCE');
 const balance=assessDurationBalance(d.durationPlan,d.duration,d.sourceRevision);
 if(balance.status!=='PLAN_COHERENT')errors.push(...balance.issues);
 // Creator-Evidenz: Extended wird in Stile ausschliessen eingegeben.
 // negative_style hat providerseitig Ausschlusssemantik; Audio-Wirkung bleibt ungetestet.
 if(d.duration<CREATOR_PROFILE.durationMin||d.duration>CREATOR_PROFILE.durationMax)warnings.push('DURATION_OUTSIDE_CREATOR_PREFERENCE');
 if(d.maxMode!==true&&d.maxMode!==false)errors.push('MAX_DECISION');
 const payload=errors.length?null:{title:d.title,style:d.style,lyrics:d.lyrics,negative_style:d.extended,custom_model_id:d.modelId,controls:{weirdness:d.weirdness/100,style_influence:d.styleInfluence/100,variety:d.variety},duration:d.duration,duration_strict:false,duration_guidance:true,max_mode:d.maxMode};
 // Freigabe bindet den gesamten Entwurf inklusive Audit, Discovery und kompiliertem Inhalt.
 const revision=payload?digest(canonical({draft:d,discovery,payload})):null;
 return {status:errors.length?'HOLD':'REVIEW_REQUIRED',errors,warnings,counts,revision,payload,balance,providerExecution:false};
}
export function release(d,discovery,approval){
 const result=inspect(d,discovery);
 if(result.status!=='REVIEW_REQUIRED'||approval?.revision!==result.revision||approval?.explicit!==true||(d.maxMode&&approval.maxExplicit!==true))return {...result,status:'HOLD',payload:null};
 return {...result,status:'LOCAL_APPROVAL_MATCH',providerExecution:false};
}
