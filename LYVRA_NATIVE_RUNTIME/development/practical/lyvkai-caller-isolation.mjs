// LyvKai: technische Kontextbindung, keine Authentifizierung oder Provider-Ausführung.
const keys = ['caller','project','sourceCommit','requestId','context'];
const callers = new Set(['LYVRA','KAIRON']);
const contexts = new Set(['DEVELOPMENT','SIMULATION','PRODUCTION','EXECUTION']);
export function validBinding(b) {
  return !!b && callers.has(b.caller) && contexts.has(b.context)
    && typeof b.sourceCommit === 'string' && /^[a-f0-9]{40}$/.test(b.sourceCommit)
    && ['project','requestId'].every(k => typeof b[k] === 'string' && b[k].trim().length > 0);
}
export function sameBinding(a,b) {
  return validBinding(a) && validBinding(b) && keys.every(k => a[k] === b[k]);
}
export function actionGate(request,current,action) {
  // current muss durch den aufrufenden Host unabhängig verifiziert werden.
  if (!sameBinding(request,current) || current.verified !== true) return 'HOLD';
  if (request.context === 'PRODUCTION' || request.context === 'EXECUTION') return 'HOLD';
  if (action === 'LOCAL_CHECK') return request.context === 'DEVELOPMENT' ? 'DEVELOPMENT_CHECK' : 'SIMULATION_CHECK';
  if (action === 'READ_DISCOVERY' && current.authenticatedRead === true) return 'READ_ALLOWED';
  return 'HOLD';
}
export function evidenceReceipt(request,current,receipt) {
  if (!sameBinding(request,current) || current.verified !== true || !sameBinding(request,receipt)) return {status:'HOLD'};
  if (typeof receipt.observation !== 'string' || !receipt.observation.trim()) return {status:'HOLD'};
  return {status:'REVIEW_REQUIRED',recipient:request.caller,binding:Object.fromEntries(keys.map(k=>[k,request[k]])),observation:receipt.observation,memoryPromotion:false,foreignWrite:false};
}
