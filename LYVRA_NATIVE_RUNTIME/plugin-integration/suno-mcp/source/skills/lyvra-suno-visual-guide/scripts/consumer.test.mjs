import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../assets/companion.js',import.meta.url),'utf8');
// Execute actual localIntent function in isolation, not a browser or host test.
const start=source.indexOf('  const workContext = ');
const end=source.indexOf('  let preferredAction = null;',start);
assert.ok(start>=0&&end>start);
function intent(settings,action){
 const sandbox={settings,action};
 return vm.runInNewContext(source.slice(start,end)+';localIntent(action)',sandbox);
}
const settings={project_key:'test',source_revision:'rev',source_bound:true,work_context:'DEVELOPMENT'};
test('development local intent',()=>{const r=intent(settings,{id:'causal-review',kind:'verify'});assert.equal(r.route,'LOCAL_UI_TEST');assert.equal(r.providerExecution,false);assert.equal(r.workspaceSwitch,false);});
test('unbound source held',()=>assert.equal(intent({...settings,source_bound:false},{id:'a',kind:'verify'}),null));
test('unsafe action held',()=>assert.equal(intent(settings,{id:'a',kind:'generate'}),null));
test('unknown context defaults to simulation',()=>assert.equal(intent({...settings,work_context:'invalid'},{id:'a',kind:'verify'}).route,'LOCAL_SIMULATION'));
