// Native LYVRA: bounded internal research policy, never a public MCP proxy.
const WEB = new Set(["WEBLYVRA_MAIN_WEBSITE","WEBLYVRA_ARTIST_DISCOVERY"]);
const READ = new Set(["library_list","workspaces_list"]);
const PURPOSES = new Set(["LEARNING","DISCOVERY","VERIFICATION"]);
export function authorizeResearch({workspace,tool,purpose,authenticatedPrivateContext=false,publicRequest=false}={}) {
  if (!WEB.has(workspace) || authenticatedPrivateContext !== true || publicRequest !== false || !READ.has(tool) || !PURPOSES.has(purpose)) return false;
  return true;
}
export async function research({context,tool,purpose,args={},invoke}={}) {
  if (!authorizeResearch({...context,tool,purpose}) || typeof invoke !== "function") throw new Error("RESEARCH_DENIED");
  if (tool==="workspaces_list" && Object.keys(args).length) throw new Error("UNSUPPORTED_ARGUMENT");
  if (tool==="library_list") {
    if (Object.keys(args).some(k=>!["limit","cursor","workspace_id"].includes(k))) throw new Error("UNSUPPORTED_ARGUMENT");
    if (!Number.isInteger(args.limit)||args.limit<1||args.limit>50) throw new Error("INVALID_LIMIT");
  }
  return {classification:"PRIVATE_METADATA_ONLY",evidence:"PROVIDER_METADATA_NOT_AUDIO",result:await invoke(tool,args)};
}
// Public publication requires independent approval and public-source evidence.
// Never forward raw provider responses, private metadata, credentials or media URLs.
export function publicDiscoveryLink({url,creatorApproved=false,publicSourceVerified=false}={}) {
  if (creatorApproved!==true||publicSourceVerified!==true||typeof url!=="string") return null;
  if (!/^https:\/\/suno\.com\/song\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(url)) return null;
  return {url};
}
export function classifyResearchEvidence({providerReadback=false,audioObserved=false,creatorFeedback=false}={}) {
  return {metadataVerified:providerReadback===true,audioVerified:audioObserved===true,creatorFeedback:creatorFeedback===true,globalRuleApproved:false};
}
