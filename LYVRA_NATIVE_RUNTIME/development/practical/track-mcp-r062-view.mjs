// Datenbrücke zur bestehenden Intelligent UI; keine neue Engine oder Freigabeautorität.
import {inspect,LIMITS} from './track-mcp-r062.mjs';
const item=(label,text)=>({label,text:String(text)});
export function trackView(draft,discovery){
 const a=inspect(draft,discovery), d=draft??{}, source='R06.2 local inspect / '+(d.sourceRevision||'Quelle offen');
 const status=a.status==='HOLD'?'BLOCKIERT':'ABGELEITET';
 const view=(id,title,items)=>({id,title,summary:'Lokaler Entwurfsbefund; kein Audio- oder Host-Nachweis.',kind:'cards',route_terms:[id,title],source,status,items});
 return {title:'LYVRA Track Control',basis:source,views:[
 view('controls','Steuerparameter',[item('Weirdness',d.weirdness??'offen'),item('Style Influence',d.styleInfluence??'offen'),item('Variety',d.variety??'offen'),item('Taste',d.tasteMode??'offen'),item('Dauer',d.duration??'offen'),item('MAX',d.maxMode===true?'ON':'nicht ON')]),
 view('counts','UTF-16 Copy Guard',Object.entries(LIMITS).map(([k,v])=>item(k,(a.counts?.[k]??'offen')+'/'+v))),
 view('audit','Drift und Freigabe',[item('Status',a.status),item('Fehler',a.errors?.join(', ')||'keine lokalen Fehler'),item('Warnungen',a.warnings?.join(', ')||'keine lokalen Warnungen'),item('Revision',a.revision??'HOLD'),item('Provider','Keine Ausführung')])],
 gaps:['Musikalische Evidenz und Creator-Freigabe bleiben nativ; lokale UI erteilt keine Provider-Freigabe.',...(a.errors??[])],
 companion:{phase:'Track Review',status,project_key:'LYVRA:TRACK_DESIGN',source_revision:String(d.sourceRevision||'UNRESOLVED').slice(0,200),next_step:a.status==='HOLD'?'Entwurf reparieren und erneut prüfen':'Creator-Review durchführen'},
 actions:[{id:'review',kind:'verify',label:'Entwurf erneut prüfen',source:'R06.2 inspect',reason:'Änderungen erfordern neue Prüfung',effect:'Neue lokale Befunde und Revision',countercheck:'Keine Provider-Ausführung',status:'VORGESCHLAGEN'}]};
}

// Kontextadaptive Erweiterung der vorhandenen View-Datenbrücke, keine Provider-Aktion.
const NAV=Object.freeze(['Übersicht','Track Design','Geräte','Copy Center','Evidenz','LiveCircle','Status']);
const FACETS=Object.freeze(['Track Design','Music Memory','Audio Analytics','Studio 2','Speech Design','MCP Control']);
export function interactiveView(draft,discovery,context={}){
 const base=trackView(draft,discovery), a=inspect(draft,discovery);
 const revision=draft?.sourceRevision;
 const bound=typeof revision==='string'&&revision.length>0&&context.sourceRevision===revision&&context.projectKey==='LYVRA:TRACK_DESIGN';
 const active=bound&&NAV.includes(context.currentView)?context.currentView:'Übersicht';
 const facets=FACETS.map(label=>({label,status:bound&&Array.isArray(context.verifiedFacets)&&context.verifiedFacets.includes(label)?'VERIFIZIERT':'READBACK_PENDING'}));
 const suggestions=[];
 const add=(id,label,reason,effect,countercheck)=>suggestions.push({id,kind:'verify',label,reason,effect,countercheck,source:'R06.2 inspect',status:'VORGESCHLAGEN',providerExecution:false});
 const errors=a.errors??[];
 if(errors.some(x=>x==='VOCAL_OVERFLOW'||x==='ENDING_RESERVE'||x==='TARGET_ALIGNMENT_REVIEW'||x==='DURATION_PLAN_REQUIRED'||x.startsWith('EVIDENCE_'))){
 add('phrase','Vocal-Phrasen optimieren','Zeitplan oder Evidenz lückenhaft','Artikulation und Gesangsdichte neu prüfen','Story und funktionale Emojis erhalten');
 add('timeline','Zeitarchitektur ausbalancieren','Zeitplan muss zur Dauer passen','Instrumental- und Vocal-Raum neu prüfen','Geschütztes Ending prüfen');
 add('causal','Kausale Beziehungen untersuchen','Musikalischer Zeitbefund benötigt Prüfung','BPM, Phrasen, Motor und Ending untersuchen','Kein Audioergebnis behaupten');
 }
 if(errors.includes('VARIETY_TASTE_CONFLICT'))add('taste','Variety und Taste prüfen','Taste nur bei Variety 1','Manuelle Route oder Taste OFF prüfen','Keine automatische Provider-Änderung');
 if(errors.includes('MODEL_NOT_VERIFIED'))add('model','Modellverfügbarkeit prüfen','Keine belegte Modellauswahl','Aktuelle Discovery lesen','Keine Generierung');
 if(errors.includes('TITLE_CHARACTERS'))add('title','Titel korrigieren','Unzulässige Titelzeichen','Nur Titel prüfen','Emojis in übrigen Feldern erhalten');
 if(!bound)add('continuity','Quellbindung prüfen','UI-Kontext nicht revisionsgebunden','Native Kontinuität lesen','Keine fremde Aktivierung');
 return {...base,navigation:{active,items:NAV.map(label=>({label,selected:label===active,kind:'view'})),facets},actions:[...base.actions,...suggestions],providerExecution:false,contextStatus:bound?'VERIFIZIERT':'READBACK_PENDING'};
}

// Creator usability evidence 2026-12-02: direct clicks work; demos must retain development context.
const CLICK_MODES=Object.freeze(['DEVELOPMENT','SIMULATION','PRODUCTION','EXECUTION']);
export function clickIntent(view,actionId,context={}){
 const action=view?.actions?.find(a=>a.id===actionId&&a.kind==='verify');
 const mode=CLICK_MODES.includes(context.mode)?context.mode:'SIMULATION';
 const revision=context.sourceRevision;
 const bound=typeof revision==='string'&&revision!=='UNRESOLVED'&&revision.length>0&&view?.companion?.source_revision===revision&&view?.contextStatus==='VERIFIZIERT';
 if(!action||!bound||mode==='EXECUTION')return {status:'HOLD',mode,providerExecution:false,workspaceSwitch:false};
 const localProduction=mode==='PRODUCTION'&&context.projectKey==='LYVRA:TRACK_DESIGN'&&context.explicitProduction===true;
 const route=localProduction?'LOCAL_TRACK_ANALYSIS':mode==='DEVELOPMENT'?'LOCAL_UI_TEST':'LOCAL_SIMULATION';
 return {status:'LOCAL_ACTION_READY',mode,route,actionId,sourceRevision:revision,workspaceSwitch:false,providerExecution:false,requiresConfirmation:false};
}
