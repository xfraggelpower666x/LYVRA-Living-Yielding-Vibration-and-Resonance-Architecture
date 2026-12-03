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
