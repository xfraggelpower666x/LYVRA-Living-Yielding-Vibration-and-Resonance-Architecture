// Private operator-side metadata guard. Not included in public Pages staging.
// No network, credentials, audio, generation, or filesystem operations.
export function collectPublicMetadata(response, existingUrls, policy) {
  if (policy?.cost !== 0 || policy?.credits !== 0 || policy?.downloads !== 0 ||
      policy?.privateOnly !== true || policy?.readOnly !== true ||
      policy?.publicOnly !== true || policy?.source !== 'authorized_public_library_read') {
    throw new Error('ZERO_RESOURCE_POLICY_REQUIRED');
  }
  if (!Array.isArray(response?.items)) throw new Error('INVALID_METADATA_PAGE');
  const seen = new Set(existingUrls);
  const added = [];
  for (const item of response.items) {
    if (item?.visibility !== 'public' || item.status !== 'complete' ||
        item.handle !== 'fraggelpower666' ||
        typeof item.id !== 'string' ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id) ||
        item.song_url !== 'https://suno.com/song/' + item.id ||
        typeof item.title !== 'string' || !item.title.trim() ||
        seen.has(item.song_url)) continue;
    seen.add(item.song_url);
    added.push({title:item.title,url:item.song_url,status:'public_library_readback',
      source:'Public library metadata readback'});
  }
  return added;
}

// Count finished productions in memory; no private item is returned or persisted.
export function createProductionCounter(policy) {
  collectPublicMetadata({items:[]},[],policy);
  const ids=new Set(), cursors=new Set();
  let earliest=null, pages=0, expectedCursor=null, exhausted=false;
  return Object.freeze({
    ingest(page, requestCursor=null) {
      if(exhausted || requestCursor!==expectedCursor || !Array.isArray(page?.items)) throw new Error('INVALID_PAGINATION_SEQUENCE');
      const next=page.next_cursor || null;
      if(next && (typeof next!=='string' || cursors.has(next))) throw new Error('CURSOR_LOOP');
      for(const item of page.items) {
        if(item?.status!=='complete' || typeof item.id!=='string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id)) continue;
        ids.add(item.id.toLowerCase());
        if(typeof item.created_at==='string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}T/.test(item.created_at) && (!earliest || item.created_at<earliest)) earliest=item.created_at;
      }
      pages++; if(next)cursors.add(next); expectedCursor=next; exhausted=!next;
      return {pages,observedCount:ids.size,complete:exhausted};
    },
    result(){return {total:exhausted?ids.size:null,earliestMonth:exhausted&&earliest?earliest.slice(0,7):null,pages,complete:exhausted};}
  });
}
// Only explicit matching private observations authorize suppression; absence never does.
export function reconcileConfirmedVisibility(catalog, observations, policy) {
  collectPublicMetadata({items:[]},[],policy);
  const privateUrls=new Set();
  for(const item of observations) {
    if(item?.visibility==='private' && item.handle==='fraggelpower666' && typeof item.id==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id) && item.song_url==='https://suno.com/song/'+item.id) privateUrls.add(item.song_url);
  }
  const visible=catalog.filter(item=>!privateUrls.has(item.url));
  return {visible,removedCount:catalog.length-visible.length};
}
