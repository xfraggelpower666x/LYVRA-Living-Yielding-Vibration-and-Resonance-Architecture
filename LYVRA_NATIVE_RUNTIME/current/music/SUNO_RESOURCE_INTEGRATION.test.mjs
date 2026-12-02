import test from 'node:test';
import assert from 'node:assert/strict';
import {authorizeResearch,research,publicDiscoveryLink,classifyResearchEvidence} from './SUNO_RESOURCE_INTEGRATION.mjs';
const context={workspace:'WEBLYVRA_ARTIST_DISCOVERY',authenticatedPrivateContext:true,publicRequest:false};
for(const workspace of ['WEBLYVRA_MAIN_WEBSITE','WEBLYVRA_ARTIST_DISCOVERY']) for(const purpose of ['LEARNING','DISCOVERY','VERIFICATION']) test(workspace+' '+purpose,()=>assert.equal(authorizeResearch({...context,workspace,purpose,tool:'library_list'}),true));
for(const tool of ['download','audio_download','generate','extend','cover','remaster','export','audio_retrieve','unknown']) test('deny '+tool,async()=>{let calls=0;await assert.rejects(research({context,tool,purpose:'DISCOVERY',invoke:()=>++calls}),/RESEARCH_DENIED/);assert.equal(calls,0)});
test('deny public',()=>assert.equal(authorizeResearch({...context,publicRequest:true,tool:'library_list',purpose:'DISCOVERY'}),false));
test('deny unauthenticated',()=>assert.equal(authorizeResearch({...context,authenticatedPrivateContext:false,tool:'library_list',purpose:'DISCOVERY'}),false));
test('deny missing context',()=>assert.equal(authorizeResearch(),false));
test('metadata result private',async()=>{let calls=0;const r=await research({context,tool:'library_list',purpose:'DISCOVERY',args:{limit:50},invoke:()=>{calls++;return {items:[]}}});assert.equal(calls,1);assert.equal(r.classification,'PRIVATE_METADATA_ONLY');assert.equal(r.evidence,'PROVIDER_METADATA_NOT_AUDIO')});
for(const args of [{limit:51},{limit:0},{limit:1,download:true}]) test('deny invalid args '+JSON.stringify(args),async()=>{let calls=0;await assert.rejects(research({context,tool:'library_list',purpose:'DISCOVERY',args,invoke:()=>++calls}));assert.equal(calls,0)});
test('public link requires approval and evidence',()=>{const url='https://suno.com/song/00000000-0000-0000-0000-000000000000';assert.equal(publicDiscoveryLink({url}),null);assert.deepEqual(publicDiscoveryLink({url,creatorApproved:true,publicSourceVerified:true}),{url});assert.equal(publicDiscoveryLink({url:url+'?download=1',creatorApproved:true,publicSourceVerified:true}),null)});
test('metadata never implies audio or global rule',()=>assert.deepEqual(classifyResearchEvidence({providerReadback:true}),{metadataVerified:true,audioVerified:false,creatorFeedback:false,globalRuleApproved:false}));

test('deny missing public request classification before provider',async()=>{const {publicRequest,...missing}=context;let calls=0;assert.equal(authorizeResearch({...missing,tool:'library_list',purpose:'DISCOVERY'}),false);await assert.rejects(research({context:missing,tool:'library_list',purpose:'DISCOVERY',args:{limit:1},invoke:()=>++calls}),/RESEARCH_DENIED/);assert.equal(calls,0)});
for(const publicRequest of [undefined,null,0,'false',true]) test('deny non-explicit private flag '+String(publicRequest),async()=>{let calls=0;await assert.rejects(research({context:{...context,publicRequest},tool:'library_list',purpose:'DISCOVERY',args:{limit:1},invoke:()=>++calls}),/RESEARCH_DENIED/);assert.equal(calls,0)});
