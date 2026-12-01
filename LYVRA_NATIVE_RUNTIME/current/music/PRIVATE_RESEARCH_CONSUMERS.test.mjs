import test from 'node:test';
import assert from 'node:assert/strict';
import {bindPrivateResearch} from './PRIVATE_RESEARCH_CONSUMERS.mjs';
function fixture(context) {
 const calls=[];
 const provider={library_list:async args=>{calls.push(['library_list',args]);return {items:[]}},workspaces_list:async args=>{calls.push(['workspaces_list',args]);return {items:[]}}};
 return {calls,api:bindPrivateResearch({provider,resolveTrustedContext:async()=>context})};
}
const ctx={workspace:'WEBLYVRA_ARTIST_DISCOVERY',authenticatedPrivateContext:true,publicRequest:false};
test('missing host rejected',()=>assert.throws(()=>bindPrivateResearch(),/PRIVATE_HOST_REQUIRED/));
for(const [name,c] of [['missing',undefined],['public',{...ctx,publicRequest:true}],['unauthenticated',{...ctx,authenticatedPrivateContext:false}],['wrong workspace',{...ctx,workspace:'WEBLYVRA_MAIN_WEBSITE'}],['missing public flag',{workspace:ctx.workspace,authenticatedPrivateContext:true}]]) test(name,async()=>{const {api,calls}=fixture(c);await assert.rejects(api.discovery('DISCOVERY','library_list',{limit:1}),/RESEARCH_DENIED/);assert.equal(calls.length,0)});
for(const tool of ['download','audio_download','generate','export','extend','unknown']) test('deny '+tool,async()=>{const {api,calls}=fixture(ctx);await assert.rejects(api.discovery('DISCOVERY',tool,{}),/RESEARCH_DENIED/);assert.equal(calls.length,0)});
test('discovery metadata',async()=>{const {api,calls}=fixture(ctx);const r=await api.discovery('DISCOVERY','library_list',{limit:1});assert.equal(r.classification,'PRIVATE_METADATA_ONLY');assert.deepEqual(calls,[['library_list',{limit:1}]])});
test('main metadata',async()=>{const {api,calls}=fixture({...ctx,workspace:'WEBLYVRA_MAIN_WEBSITE'});await api.main('VERIFICATION','workspaces_list',{});assert.deepEqual(calls,[['workspaces_list',{}]])});
test('invalid limit denied before provider',async()=>{const {api,calls}=fixture(ctx);await assert.rejects(api.discovery('LEARNING','library_list',{limit:51}),/INVALID_LIMIT/);assert.equal(calls.length,0)});
test('unknown purpose denied',async()=>{const {api,calls}=fixture(ctx);await assert.rejects(api.discovery('EXPORT','library_list',{limit:1}),/RESEARCH_DENIED/);assert.equal(calls.length,0)});
