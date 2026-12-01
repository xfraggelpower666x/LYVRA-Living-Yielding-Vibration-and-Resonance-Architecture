// Pure delta planner: no writes, no external authority, no deletion by omission.
export function planDelta(before,after,{complete=false,publicTarget=false,privacyApproved=false}={}){
 const valid=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([p,h])=>p.length>0&&!p.startsWith('/')&&!p.includes('\\')&&p.split('/').every(s=>s&&s!=='.'&&s!=='..')&&typeof h==='string'&&/^[a-f0-9]{40}$/.test(h));
 if(!valid(before)||!valid(after)||!complete||(publicTarget&&!privacyApproved))return {status:'HOLD',changed:[],missing:[],unchanged:[]};
 const changed=Object.keys(after).filter(p=>before[p]!==after[p]).sort();
 const missing=Object.keys(before).filter(p=>!Object.hasOwn(after,p)).sort();
 const unchanged=Object.keys(after).filter(p=>before[p]===after[p]).sort();
 return {status:missing.length?'HOLD_REMOVAL_REVIEW':'DELTA_READY',changed,missing,unchanged};
}
export function verifyParity(expected,observed){
 const p=planDelta(expected,observed,{complete:true});
 return p.status==='DELTA_READY'&&p.changed.length===0&&p.missing.length===0;
}
