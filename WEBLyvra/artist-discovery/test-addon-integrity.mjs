#!/usr/bin/env node
import {readFileSync,existsSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
const root=dirname(fileURLToPath(import.meta.url));
const html=readFileSync(join(root,'index.html'),'utf8');
// Parse the actual inline browser JavaScript without executing DOM or external network actions.
const inlineScripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(match=>match[1]).filter(Boolean);
assert.ok(inlineScripts.length>0,'missing executable inline add-on scripts');
for(const code of inlineScripts)assert.doesNotThrow(()=>new Script(code,{filename:'artist-discovery-inline.js'}),'embedded JavaScript syntax regression');
const suno=JSON.parse(readFileSync(join(root,'data/suno-releases.json'),'utf8')).public_songs;
const soundcloud=JSON.parse(readFileSync(join(root,'data/soundcloud-albums.json'),'utf8')).albums;
const soundcloudTracks=JSON.parse(readFileSync(join(root,'data/soundcloud-tracks.json'),'utf8')).tracks;
const platform=JSON.parse(readFileSync(join(root,'data/platforms.json'),'utf8'));
const found=html.match(/const discoItems=(\[[^;]*\]);\s*const discoState=/s);
assert.ok(found,'embedded unified diskography missing');
const entries=JSON.parse(found[1]);
assert.ok(suno.length>=462,'protected 462-entry Suno baseline regressed');
assert.ok(entries.length>=629,'protected 629-entry unified discovery baseline regressed');
assert.equal(soundcloud.length,49,'current SoundCloud album/set snapshot count mismatch');
assert.equal(soundcloudTracks.length,205,'current SoundCloud track/mix snapshot count mismatch');
const trackUrls=new Set();
for(const track of soundcloudTracks){
 assert.ok(track.title&&typeof track.title==='string','SoundCloud track title missing');
 assert.ok(/^https:\/\/soundcloud\.com\/fraggelpower666\//.test(track.url),'unexpected artist track URL');
 assert.ok(!track.url.includes('/sets/'),'SoundCloud album/set leaked into track inventory');
 assert.ok(!trackUrls.has(track.url),'duplicate SoundCloud track URL');
 trackUrls.add(track.url);
}
assert.equal(entries.length,suno.length+soundcloud.length+soundcloudTracks.length,'discography missing entries');
const urls=new Set();
for(const entry of entries){
 assert.ok(['Suno','SoundCloud'].includes(entry.provider),'unknown provider');
 assert.ok(typeof entry.title==='string'&&entry.title.length>0,'title missing');
 assert.ok(/^https:\/\/(suno\.com\/song\/|soundcloud\.com\/fraggelpower666\/)/.test(entry.url),'unexpected release URL');
 assert.ok(!urls.has(entry.url),'duplicate release URL');
 urls.add(entry.url);
}
for(const original of [...suno,...soundcloud,...soundcloudTracks])assert.ok(urls.has(original.url),'original public URL lost');
for(const token of ['populateRadio(section)','lyvra:languagechange','lyvra-language','id="discography"','const originalArt=','discoState.limit+=40','rel=\'noopener noreferrer\''])assert.ok(html.includes(token),'protected capability missing: '+token);
for(const name of ['lyvra-hero-crest.webp','lyvra-resonance-banner.webp','lyvra-cyber-emblem.webp','lyvra-666soundsdesign-wordmark.webp'])assert.ok(html.includes(name),'progressive art slot missing '+name);
// New WEBLyvra staged artwork must remain complete; this checks presence, not binary hashes or deployment.
for(let i=1;i<=17;i++){
 const name=`art-${String(i).padStart(2,'0')}.webp`;
 const staged=join(root,'assets','addon-20261018',name);
 const snapshot=join(root,'source-snapshots','LYVRA_NEW_ART_20261018','optimized',name);
 const png=join(root,'source-snapshots','LYVRA_NEW_ART_20261018','originals',name.slice(0,-5)+'.png');
 for(const file of [staged,snapshot,png])assert.ok(existsSync(file),'missing artwork/source: '+file);
 const stagedBytes=readFileSync(staged),snapshotBytes=readFileSync(snapshot),originalBytes=readFileSync(png);
 assert.ok(stagedBytes.length>12,'empty or truncated staged WebP: '+name);
 assert.equal(stagedBytes.toString('ascii',0,4),'RIFF','WebP RIFF signature missing: '+name);
 assert.equal(stagedBytes.toString('ascii',8,12),'WEBP','WebP magic missing: '+name);
 assert.ok(stagedBytes.equals(snapshotBytes),'staged/snapshot WebP byte drift: '+name);
 assert.ok(originalBytes.length>24,'empty or truncated source PNG: '+name);
 assert.ok(originalBytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'PNG signature missing: '+name);
}
for(const name of ['art-14.webp','art-17.webp'])assert.ok(html.includes(name),'Global Resonance/brand artwork missing: '+name);
// Google Resonance must not fabricate organic traffic or Google rank.
for(const token of ['id="google-resonance"','renderGoogleResonance(lang)','grPlatforms','grProducts','grState.filter','grCopy','MESSDATEN AUSSTEHEND','METRICS PENDING','Google Search Console','noopener noreferrer'])assert.ok(html.includes(token),'Google Resonance capability missing: '+token);
assert.ok(html.includes("value.textContent='—'"),'unverified search metric must remain empty');
assert.ok(html.includes("item.level/3*100"),'evidence-tier progress bars missing');
assert.ok(html.includes("sort((a,b)=>b.level-a.level"),'ranking must sort by evidence level');
assert.ok(html.includes('Suno: '+suno.length+' katalogisierte öffentliche Song-URLs'),'stale German discovery count');
assert.ok(html.includes('Suno: '+suno.length+' catalogued public song URLs'),'stale English discovery count');
assert.ok(html.includes('SoundCloud: 49 Alben/Sets und 205 Tracks/Mixe'),'German SoundCloud count regressed');
assert.ok(html.includes('SoundCloud: 49 albums/sets and 205 tracks/mixes'),'English SoundCloud count regressed');
assert.ok(!html.includes('Suno: 418')&&!html.includes('Suno: 436')&&!html.includes('SoundCloud: 30'),'obsolete count restored');
assert.ok(html.includes('LIVE ON WEBLYVRA')&&html.includes('AUF WEBLYVRA LIVE'),'live standalone classification missing');
assert.ok(html.includes('Dieses eigenständige Add-on ist über WEBLyvra live erreichbar'),'German footer must reflect productive standalone deployment');
assert.ok(html.includes('This standalone add-on is live on WEBLyvra'),'English footer must reflect productive standalone deployment');
assert.ok(!html.includes('Diese Vorschau ist unabhängig von der produktiven LYVRA-Webseite.')&&!html.includes('This preview is separate from the production LYVRA website.'),'obsolete standalone preview copy restored');
assert.ok(html.includes('grState.filter=key')&&html.includes('aria-pressed'),'reach filters must update pressed state');
assert.ok(html.includes("const source=[...grPlatforms,...grProducts]"),'ranking has lost indexed platforms and curated products');
assert.ok(html.includes("w.level+' '+item.level+'/3"),'ranking accessibility provenance label missing');
// Separate, voluntary public search checks must never be presented as measured Google rankings.
for(const token of ['gr-search-check','encodeURIComponent(',"'https://www.google.com/search?q='+encodeURIComponent",'w.checkHelp','Check on Google','Google prüfen','item.label'])assert.ok(html.includes(token),'Google item search source check missing: '+token);
assert.ok(html.includes("'linked_from_current_weblyvra_or_mixcloud'].includes(p.status)?2:1"),'verified crosslinked profiles must receive tier 2 rather than fallback tier 1');
assert.ok(html.includes("label:'ALIEN (BLUE LASER GALAXY INVASION) (Special Version)',url:'https://tidal.com/album/564577352'"),'TIDAL release title must preserve verified Special Version suffix');
// The product reach filter must report catalogued row counts, not invent analytics.
for(const token of ["results:'Dokumentierte Einträge: '","results:'Documented entries: '","resultCount.textContent=w.results+source.length","resultCount.setAttribute('role','status')","rankPanel.append(rankHeading,rankInfo,filters,resultCount,listing"]){
 assert.ok(html.includes(token),'accessible bilingual product-reach result count missing: '+token);
}
// Mobile reach layout, keyboard focus and concise screen-reader announcement must survive.
for(const token of ['@media(max-width:480px)','#google-resonance .gr-item .gr-label{grid-column:1/-1}','#google-resonance .gr-filter button:focus-visible','#google-resonance a:focus-visible','min-height:44px',"listing.setAttribute('role','list')","row.setAttribute('role','listitem')","resultCount.setAttribute('role','status')","track.setAttribute('aria-label',item.label"]){
 assert.ok(html.includes(token),'mobile/accessibility regression: '+token);
}
assert.ok(html.includes('#google-resonance .gr-link-row a{display:inline-flex;align-items:center;min-height:44px;'), 'product reach source and search links must keep at least 44px touch height');
for(const token of ['@media(forced-colors:active)','outline:3px solid Highlight','forced-color-adjust:none;background:Highlight','border:2px solid Highlight']){
 assert.ok(html.includes(token),'forced-colors keyboard/visual regression: '+token);
}
assert.ok(!html.includes("listing.setAttribute('aria-live','polite')"),'duplicate live-region announcements reintroduced');
// A DE/EN language switch re-renders the filter buttons: preserve the specific focused key.
for(const token of ["const focusedReachFilter=document.activeElement?.closest?.('#google-resonance .gr-filter button')?.dataset.reachFilter","button.dataset.reachFilter=key","if(focusedReachFilter)filters.querySelector('[data-reach-filter=\"'+focusedReachFilter+'\"]')?.focus({preventScroll:true})"]){
 assert.ok(html.includes(token),'reach keyboard focus must survive language changes: '+token);
}
// Preserve exact external source/search link focus when a DE/EN change rebuilds the ranking.
for(const token of ["const focusedReachLink=document.activeElement?.closest?.('#google-resonance .gr-item a')","const focusedReachHref=focusedReachLink?.href","focusedReachLink?.classList.contains('gr-search-check')?'search':'source'","link.href===focusedReachHref","replacement?.focus({preventScroll:true})"]){
 assert.ok(html.includes(token),'reach source/search keyboard focus regression: '+token);
}
// The discovered Product Reach DE/EN focus contract must have an accessible user-facing entry point.
for(const token of ['role="group" aria-label="Language / Sprache"','data-addon-lang="de"','data-addon-lang="en"','.addon-lang button:focus-visible','min-width:44px;min-height:44px',"button.dataset.addonLang===lang","localStorage.setItem('lyvra-language',selected)","new CustomEvent('lyvra:languagechange'"]){
 assert.ok(html.includes(token),'visible bilingual mobile language control regression: '+token);
}
// Visible filter badges must report actual inventory category counts, never the 617-link discography count.
for(const token of ["const reachEntries=[...grPlatforms,...grProducts]","key==='all'?reachEntries.length:reachEntries.filter(item=>item.category===key).length","button.textContent=w[key]+' ('+count+')'","button.setAttribute('aria-pressed',String(grState.filter===key))"]){
 assert.ok(html.includes(token),'Product Reach badge/state contract missing: '+token);
}
assert.ok(!html.includes("anchor.setAttribute('aria-label',item.label+"),'release source link should announce its visible name only, not repeat the evidence tier');
assert.ok(html.includes('Die Position dort ist nicht gemessen'),'Google uncertainty disclosure missing');
assert.ok(html.includes('Its position is not measured'),'English Google uncertainty disclosure missing');
assert.ok(html.includes('prefers-reduced-motion'),'reduced-motion safety missing');
assert.ok(platform.platforms.length>=15,'platform coverage unexpectedly reduced');
assert.ok(platform.radio?.players?.length>=4,'radio provider coverage unexpectedly reduced');
console.log('PASS: '+suno.length+' Suno + '+soundcloud.length+' SoundCloud sets + '+soundcloudTracks.length+' distinct SoundCloud tracks + 17 staged WebP/source byte-pair checks + UI/radio/language regression');
console.log('NOTE: original WebP binary remote verification is separate; this test does not claim asset delivery.');

// Standalone migration and private metadata projection regression.
const {collectPublicMetadata}=await import('./metadata-sync-guard.mjs');
const policy={cost:0,credits:0,downloads:0,privateOnly:true,readOnly:true,publicOnly:true,source:'authorized_public_library_read'};
const id='12345678-1234-1234-1234-123456789abc';
const song={id,title:'Public test',song_url:'https://suno.com/song/'+id,handle:'fraggelpower666',visibility:'public',status:'complete',metadata:{style:'DO NOT EXPORT'}};
assert.throws(()=>collectPublicMetadata({items:[song]},[],{...policy,credits:1}));
assert.throws(()=>collectPublicMetadata({items:[song]},[],{...policy,downloads:1}));
assert.throws(()=>collectPublicMetadata({items:[song]},[],{...policy,cost:1}));
assert.throws(()=>collectPublicMetadata({items:[song]},[],{...policy,privateOnly:false}));
assert.equal(collectPublicMetadata({items:[song]},[song.song_url],policy).length,0);
assert.equal(collectPublicMetadata({items:[{...song,visibility:'private'}]},[],policy).length,0);
assert.equal(collectPublicMetadata({items:[{...song,song_url:'https://example.com/'}]},[],policy).length,0);
const projected=collectPublicMetadata({items:[song,song]},[],policy);
assert.equal(projected.length,1);
assert.deepEqual(Object.keys(projected[0]).sort(),['source','status','title','url']);
const mainHtml=readFileSync(join(root,'../live/dist/index.html'),'utf8');
const mainRenderer=readFileSync(join(root,'../live/dist/dynasty.js'),'utf8');
const mainData=readFileSync(join(root,'../live/dist/dynasty-data.js'),'utf8');
const embeddedPlatforms=JSON.parse(html.match(/const entries=(\[[^\n]*?\]);const groups=/)[1]);
const legacyUrls=[...mainData.matchAll(/^\s*(\w+):\{symbol:'[^']*',url:'([^']+)'/gm)].map(x=>x[2]);
assert.equal(legacyUrls.length,17);
for(const url of legacyUrls){assert.ok(platform.platforms.some(x=>x.url===url));assert.ok(embeddedPlatforms.some(x=>x.url===url));}
assert.equal((mainHtml.match(/href="\/artist-discovery\/"/g)||[]).length,1);
assert.ok(mainHtml.includes('Artist Discovery ↗'));
assert.ok(!mainRenderer.includes("${cards('all')}"));
assert.ok(mainRenderer.includes('class="dyn-contact"'));
assert.ok(mainHtml.includes('embed/miniplayer.html'));
assert.ok(!html.includes('metadata-sync-guard.mjs'));
assert.ok(suno.length>=761);
console.log('PASS: standalone migration and private metadata guard regression');

// Historical counter, explicit visibility and quick navigation regression.
const {createProductionCounter,reconcileConfirmedVisibility}=await import('./metadata-sync-guard.mjs');
const historical=createProductionCounter(policy);
assert.equal(historical.result().total,null);
const historicalSong={...song,created_at:'2025-11-12T12:00:00Z'};
assert.equal(historical.ingest({items:[historicalSong],next_cursor:'synthetic-next'}).complete,false);
assert.equal(historical.result().total,null);
assert.throws(()=>historical.ingest({items:[]},'wrong-cursor'));
assert.equal(historical.ingest({items:[historicalSong]},'synthetic-next').complete,true);
assert.deepEqual(historical.result(),{total:1,earliestMonth:'2025-11',pages:2,complete:true});
assert.equal(reconcileConfirmedVisibility(projected,[],policy).removedCount,0);
assert.equal(reconcileConfirmedVisibility(projected,[{...song,visibility:'private'}],policy).removedCount,1);
assert.equal(reconcileConfirmedVisibility(projected,[{...song,visibility:'private',handle:'different'}],policy).removedCount,0);
for(const token of ['data-discovery-provider','disco-overview','button.dataset.discoveryProvider','5.839 erfasste fertiggestellte Suno-Produktionen','5,839 observed completed Suno productions','21.11.2025','global deduplication not yet fully verified','Only public releases are linked.'])assert.ok(html.includes(token),token);
console.log('PASS: historical aggregate, confirmed visibility and quick navigation contracts');

// 2026-12-28: native public collections stay separate from the existing diskography/staging inventory.
const sunoCatalog=JSON.parse(readFileSync(join(root,'data/suno-releases.json'),'utf8'));
const collections=JSON.parse(html.match(/const sunoCollections=(\[[^;]*\]);\s*const discoItems=/s)[1]);
assert.ok(suno.length>=2013,'protected 2013-song baseline regressed');
assert.ok(sunoCatalog.albums.length>=29,'protected native public album baseline regressed');
assert.ok(sunoCatalog.playlists.length>=4,'protected public playlist baseline regressed');
const nativeAlbums=collections.filter(x=>x.type==='suno_album');
const nativePlaylists=collections.filter(x=>x.type==='suno_playlist');
assert.equal(nativeAlbums.length,sunoCatalog.albums.length);
assert.equal(nativePlaylists.length,sunoCatalog.playlists.length);
assert.equal(new Set([...entries,...collections].map(x=>x.url)).size,entries.length+collections.length);
for(const x of nativeAlbums){assert.match(x.url,/^https:\/\/suno\.com\/album\/[a-f0-9-]{36}$/i);assert.ok(sunoCatalog.albums.some(a=>a.url===x.url&&a.title===x.title&&a.observed_song_count===x.track_count&&a.status==='public_native_album_readback'));}
for(const x of nativePlaylists){assert.match(x.url,/^https:\/\/suno\.com\/playlist\/[a-f0-9-]{36}$/i);assert.ok(sunoCatalog.playlists.some(a=>a.url===x.url&&a.title===x.title));}
assert.ok(nativeAlbums.some(x=>x.title==='RISE OF THE AI SYSTEMS'));
assert.ok(nativePlaylists.some(x=>x.title==='Paradise City')&&nativePlaylists.some(x=>x.title==='Little Lyv'));
for(const token of ['function discoveryInventory(key)','sunoCollections.filter(x=>x.type===key)','discoItems.filter(x=>x.provider===key)','w.count(Math.min(matches.length,discoState.limit),matches.length)',"['suno_album',w.nativeAlbums]","['suno_playlist',w.playlists]"])assert.ok(html.includes(token),token);
console.log('PASS: native Suno albums/playlists separated, link counts and searchable bilingual categories verified');
