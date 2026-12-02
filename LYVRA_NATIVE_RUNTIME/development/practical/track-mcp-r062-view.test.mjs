import {test} from 'node:test';
import assert from 'node:assert/strict';
import {trackView,interactiveView} from './track-mcp-r062-view.mjs';
test('missing draft stays held',()=>{const v=trackView(null,null);assert.equal(v.companion.status,'BLOCKIERT');assert.equal(v.views.length,3);assert.ok(v.gaps.includes('DRAFT_REQUIRED'));});
test('actual UTF16 counts and contextual controls',()=>{const v=trackView({extended:'🌀',weirdness:86,variety:0,tasteMode:'ON'},{});assert.equal(v.views[1].items.find(x=>x.label==='extended').text,'2/1000');assert.ok(v.gaps.includes('VARIETY_TASTE_CONFLICT'));});
test('no generation action or private payload',()=>{const v=trackView({lyrics:'private fixture'},{});assert.ok(!JSON.stringify(v).includes('private fixture'));assert.ok(v.actions.every(x=>x.kind==='verify'));});

test('original seven navigation entries retained',()=>{const v=interactiveView(null,null);assert.equal(v.navigation.items.length,7);assert.equal(v.navigation.active,'Übersicht');assert.equal(v.contextStatus,'READBACK_PENDING');});
test('revision mismatch does not restore navigation',()=>{const v=interactiveView({sourceRevision:'a'},null,{sourceRevision:'b',projectKey:'LYVRA:TRACK_DESIGN',currentView:'Evidenz',verifiedFacets:['Studio 2']});assert.equal(v.navigation.active,'Übersicht');assert.ok(v.navigation.facets.every(x=>x.status==='READBACK_PENDING'));});
test('bound navigation and explicitly verified facets',()=>{const v=interactiveView({sourceRevision:'a'},null,{sourceRevision:'a',projectKey:'LYVRA:TRACK_DESIGN',currentView:'Evidenz',verifiedFacets:['Track Design']});assert.equal(v.navigation.active,'Evidenz');assert.equal(v.navigation.facets.filter(x=>x.status==='VERIFIZIERT').length,1);});
test('duration conflict suggestions are local and causal',()=>{const v=interactiveView({lyrics:'private fixture'},null);for(const id of ['phrase','timeline','causal'])assert.ok(v.actions.some(x=>x.id===id&&x.reason&&x.effect&&x.countercheck));assert.ok(v.actions.every(x=>x.kind==='verify'));assert.equal(v.providerExecution,false);assert.ok(!JSON.stringify(v).includes('private fixture'));});
