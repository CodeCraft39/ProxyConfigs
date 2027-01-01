// Generated Shadowrocket diagnostic. Fixed synthetic data only. sr-buffer-20270101.1
// Diagnostic wrapper. Shadowrocket buffers both hooked paths before entry.
(() => {
  const mode = 'buffer';
  const build = 'sr-buffer-20270101.1';
  const origin = 'https://youtube-enhance-buffer-probe.hermanworkstk.workers.dev';
  const start = Date.now();
  let done = false;
  let id = 'none';
  function log(event) {
    try { console.log('[YT-BUFFER] build=' + build + ' mode=' + mode + ' id=' + id + ' event=' + event); }
    catch { /* The native logging bridge may already have been released. */ }
  }
  function finish(result) {
    if (done) return;
    done = true;
    try { $done(result); } catch { log('native-completion-failed'); }
  }
  if (typeof $task !== 'undefined' || typeof $response === 'undefined' ||
      typeof $request === 'undefined' || ($request.method && $request.method !== 'POST')) return finish({});
  const base = origin + '/v1/' + mode + '/';
  const match = $request.url?.startsWith(base) &&
    /^([0-9]+)\/(normal|pair|slow)\/(\d{13}-\d{1,3})$/.exec($request.url.slice(base.length));
  if (!match || !['4','16','32','64'].includes(match[1])) return finish({});
  id = match[3];
  const original = $response.headers || {};
  const fixture = Object.keys(original).find(k => k.toLowerCase() === 'x-yte-fixture');
  if (!fixture || original[fixture] !== [build,mode,...match.slice(1)].join('/')) return finish({});
  log('entered');
  try {
    const body = $response.body ?? $response.bodyBytes;
    const bytes = body?.byteLength;
    if (bytes !== 235 + Number(match[1]) * 65540) {
      log('bad-input');
      return finish({});
    }
    const headers = {};
    for (const name of Object.keys(original)) {
      if (/^x-yte-hook$/i.test(name)) continue;
      if (mode==='local' && /^(?:content-length|transfer-encoding)$/i.test(name)) continue;
      headers[name] = original[name];
    }
    function send(output, backend) {
      const size = output ? output.byteLength : bytes;
      headers['X-YTE-Hook'] = [build,mode,id,bytes,size,start,Date.now(),backend].join('/');
      log('returning bytes=' + bytes + ' output=' + size + ' backend=' + backend);
      finish(output ? {headers,body:output} : {headers});
    }
    send(undefined,'pass');
  } catch {
    log('hook-error');
    finish({});
  }
})();
