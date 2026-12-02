// Shared Guidance Daemon: reine Auswertung, keine autonome Ausführung.
const keys=['system','workspace','lineage','facet','revision','mode'];
const modes=new Set(['DEVELOPMENT','SIMULATION','PRODUCTION','EXECUTION']);
const sha=/^[a-f0-9]{40}$/;
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
export function validContext(c){
 return !!c && c.system==='LYVRA' && modes.has(c.mode) && sha.test(c.revision??'') && keys.every(k=>nonempty(c[k])) && c.verified===true;
}
export function sameContext(a,b){
 return validContext(a)&&validContext(b)&&keys.every(k=>a[k]===b[k]);
}
const scoped=c=>({...Object.fromEntries(keys.map(k=>[k,c[k]])),verified:true});
export function postStep(context,event,previous=null,actions=[]){
 if(!validContext(context)||!event||!sameContext(context,event.context)||!nonempty(event.stepId)) return {status:'HOLD',reason:'CONTEXT_UNVERIFIED',actions:[]};
 const verified=event.status==='VERIFIED'&&nonempty(event.evidenceRef)&&event.observed===true;
 const comparable=previous&&sameContext(context,previous.context)&&previous.stepId===event.stepId;
 const repeated=verified?0:comparable?Math.max(0,Number.isSafeInteger(previous.repeated)?previous.repeated:0)+1:1;
 const stalled=repeated>=2;
 const candidates=actions.filter(a=>a&&sameContext(context,a.context)&&nonempty(a.id)&&nonempty(a.command)&&nonempty(a.reason)&&nonempty(a.evidenceRef)&&nonempty(a.expectedEffect)&&nonempty(a.countercheck)&&a.available===true&&a.prerequisitesMet===true&&['READ','LOCAL_CHECK','GUIDED_WRITE'].includes(a.kind));
 const unique=candidates.filter(a=>candidates.filter(b=>b.id===a.id).length===1);
 const menu=unique.map(a=>({...a,context:scoped(context),requiresRevalidation:true,autoExecute:false}));
 const next=stalled?menu.find(a=>a.authorized===true&&(a.kind==='READ'||a.kind==='LOCAL_CHECK')):menu.find(a=>a.authorized===true&&a.kind!=='GUIDED_WRITE');
 return {status:verified?'VERIFIED':stalled?'REPAIR_REQUIRED':'PARTIAL',context:scoped(context),stepId:event.stepId,repeated,stalled,observation:event.observation??null,evidenceRef:verified?event.evidenceRef:null,menu,actions:menu,next:next?.id??null,requiresHostExecution:true,renderAfterStep:true};
}
export function clickGate(context,issued,actionId,liveActions=[]){
 if(!validContext(context)||!issued||!keys.every(k=>context[k]===issued.context?.[k]))return 'HOLD';
 const a=issued.actions?.find(x=>x.id===actionId), b=liveActions.find(x=>x.id===actionId);
 if(!a||!b||!sameContext(context,b.context)||b.available!==true||b.prerequisitesMet!==true||b.authorized!==true||a.command!==b.command||a.kind!==b.kind)return 'HOLD';
 if(!['READ','LOCAL_CHECK','GUIDED_WRITE'].includes(b.kind))return 'HOLD';
 if(b.kind==='GUIDED_WRITE')return 'REVIEW_REQUIRED';
 return 'HOST_ACTION_REQUIRED';
}
