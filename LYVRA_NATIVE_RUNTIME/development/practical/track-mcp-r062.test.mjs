import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect,release,preferredDraft,assessDurationBalance} from './track-mcp-r062.mjs';
const discovery={revision:'live-fixture',models:[{id:'fixture',can_use:true}]};
function plan(target=355){return {sourceRevision:'fixture-source',targetSeconds:target,bpm:144,sections:[{bars:Math.round((target-20)*.6),vocalSeconds:80,purpose:'synthetic narrative and motor'},{bars:12,vocalSeconds:0,purpose:'synthetic outro'}],outroReserveSeconds:20,lyricDensity:'fixture',delivery:'fixture',repetition:'fixture',instrumentalDevelopment:'fixture',semanticCompleteness:'fixture',underfillRisk:'fixture',overfillRisk:'fixture'};}
function draft(){return {mode:'custom',title:'Test',extended:'Dry motor 🌀',style:'Dry motor 🌀',lyrics:'[Outro] Silence',tasteMode:'OFF',taste:'',modelId:'fixture',discoveryRevision:discovery.revision,sourceRevision:'fixture-source',weirdness:86,styleInfluence:86,variety:1,duration:355,durationPlan:plan(),durationStrict:false,maxMode:false,translation:[{field:'style',text:'Dry motor 🌀'}],audit:{sourceRevision:'fixture-source',...Object.fromEntries(['motor','relations','pressure','ending','drift','functionalEmoji','durationBalance'].map(k=>[k,{status:'PASS',evidence:'synthetic fixture, not audio evidence'}]))}};}
test('UTF16 exact',()=>assert.equal(inspect(draft(),discovery).counts.extended,12));
test('emoji overflow',()=>assert.ok(inspect({...draft(),style:'🌀'.repeat(501)},discovery).errors.includes('LIMIT_style')));
test('86 contextual warning',()=>assert.equal(inspect(draft(),discovery).warnings.length,2));
test('87 needs reason',()=>assert.ok(inspect({...draft(),weirdness:87},discovery).errors.includes('REASON_weirdness')));
test('Taste Off dependency',()=>assert.ok(inspect({...draft(),variety:0,tasteMode:'ON'},discovery).errors.includes('VARIETY_TASTE_CONFLICT')));
test('Taste no invented provider field',()=>assert.ok(inspect({...draft(),tasteMode:'ON'},discovery).errors.includes('TASTE_MANUAL_ROUTE_REQUIRED')));
test('model unavailable',()=>assert.ok(inspect({...draft(),modelId:'missing'},discovery).errors.includes('MODEL_NOT_VERIFIED')));
test('audit required',()=>assert.equal(inspect({...draft(),audit:{}},discovery).status,'HOLD'));
test('Extended exact direct binding',()=>{const d={...draft(),extended:'Dry 🌀',style:'Pressure ⚡',lyrics:'[End] 🌑',translation:[]};const p=inspect(d,discovery).payload;assert.equal(p.negative_style,d.extended);assert.equal(p.style,d.style);assert.equal(p.lyrics,d.lyrics);});
test('duration balance evidence mandatory',()=>{const d=draft();delete d.audit.durationBalance;assert.ok(inspect(d,discovery).errors.includes('AUDIT_durationBalance'));});
test('title guard only title',()=>{for(const title of ['Bad!','Bad — Title','Bad 🌀','Bad_Title'])assert.ok(inspect({...draft(),title},discovery).errors.includes('TITLE_CHARACTERS'));assert.equal(inspect({...draft(),title:'GOOD - TITLE'},discovery).status,'REVIEW_REQUIRED');});
test('Taste only at variety one and manual',()=>{for(const variety of [0,2,3,4])assert.ok(inspect({...draft(),variety,tasteMode:'ON'},discovery).errors.includes('VARIETY_TASTE_CONFLICT'));assert.ok(!inspect({...draft(),variety:1,tasteMode:'ON'},discovery).errors.includes('VARIETY_TASTE_CONFLICT'));});
test('preferred model from live evidence only',()=>{const d=preferredDraft({revision:'fixture',models:[{name:'666SD_ PsyTrance',id:'fixture',can_use:true}]});assert.equal(d.modelId,'fixture');assert.equal(d.maxMode,true);assert.equal(d.variety,0);assert.equal(d.duration,355);assert.equal(d.providerExecution,false);assert.equal(preferredDraft({models:[]}).modelId,null);});
test('duration preference is not a rigid constraint',()=>{const r=inspect({...draft(),duration:330,durationPlan:plan(330)},discovery);assert.equal(r.status,'REVIEW_REQUIRED');assert.ok(r.warnings.includes('DURATION_OUTSIDE_CREATOR_PREFERENCE'));});
test('strict truncation rejected',()=>assert.equal(inspect({...draft(),durationStrict:true},discovery).status,'HOLD'));
test('approval invalidated by changes',()=>{const d=draft(),a={revision:inspect(d,discovery).revision,explicit:true};assert.equal(release(d,discovery,a).status,'LOCAL_APPROVAL_MATCH');assert.equal(release({...d,title:'Changed'},discovery,a).status,'HOLD');});
test('max needs named consent',()=>{const d={...draft(),maxMode:true};assert.equal(release(d,discovery,{revision:inspect(d,discovery).revision,explicit:true}).status,'HOLD');});
test('no execution',()=>assert.equal(inspect(draft(),discovery).providerExecution,false));

test('live schema nesting',()=>{const p=inspect(draft(),discovery).payload;assert.deepEqual(p.controls,{weirdness:.86,style_influence:.86,variety:1});assert.equal(p.duration,355);assert.equal(p.duration_strict,false);assert.equal(p.max_mode,false);});
test('invalid reason fails closed',()=>assert.equal(inspect({...draft(),weirdness:99,reasons:{weirdness:42}},discovery).status,'HOLD'));

test('null model and missing id fail closed',()=>assert.equal(inspect({...draft(),modelId:undefined},{...discovery,models:[null]}).status,'HOLD'));

test('native time plan must match source and duration',()=>{const d=draft();assert.equal(assessDurationBalance(d.durationPlan,d.duration,d.sourceRevision).status,'PLAN_COHERENT');assert.ok(inspect({...d,duration:350},discovery).errors.includes('DURATION_PLAN_REQUIRED'));});
test('overfill and ending reserve held',()=>{const d=draft();d.durationPlan.sections[1].vocalSeconds=100;const r=inspect(d,discovery);assert.ok(r.errors.includes('VOCAL_OVERFLOW'));assert.ok(r.errors.includes('ENDING_RESERVE'));});
test('underfill evidence missing held',()=>{const d=draft();delete d.durationPlan.underfillRisk;assert.ok(inspect(d,discovery).errors.includes('EVIDENCE_underfillRisk'));});
