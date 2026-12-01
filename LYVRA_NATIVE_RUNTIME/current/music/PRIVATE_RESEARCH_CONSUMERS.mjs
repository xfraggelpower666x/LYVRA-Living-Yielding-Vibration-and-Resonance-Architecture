// Internal dependency-injected adapter; never import into public dist or expose an HTTP endpoint.
import {research,publicDiscoveryLink} from './SUNO_RESOURCE_INTEGRATION.mjs';
export function bindPrivateResearch({resolveTrustedContext,provider}={}) {
  if(typeof resolveTrustedContext!=='function'||typeof provider?.library_list!=='function'||typeof provider?.workspaces_list!=='function') throw new Error('PRIVATE_HOST_REQUIRED');
  const invoke=(tool,args)=>{if(tool==='library_list')return provider.library_list(args);if(tool==='workspaces_list')return provider.workspaces_list(args);throw new Error('RESEARCH_DENIED')};
  const run=async(workspace,purpose,tool,args)=>{
    const trusted=await resolveTrustedContext();
    if(trusted?.authenticatedPrivateContext!==true||trusted?.publicRequest!==false||trusted?.workspace!==workspace)throw new Error('RESEARCH_DENIED');
    return research({context:trusted,tool,purpose,args,invoke});
  };
  return Object.freeze({
    main:(purpose,tool,args)=>run('WEBLYVRA_MAIN_WEBSITE',purpose,tool,args),
    discovery:(purpose,tool,args)=>run('WEBLYVRA_ARTIST_DISCOVERY',purpose,tool,args)
  });
}
export {publicDiscoveryLink};
