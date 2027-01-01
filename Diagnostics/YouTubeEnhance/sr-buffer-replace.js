// Generated Shadowrocket diagnostic. Fixed synthetic data only. sr-buffer-20270101.6
// Diagnostic wrapper. Shadowrocket buffers the response before entry.
(() => {
  const mode = 'replace';
  const build = 'sr-buffer-20270101.6';
  const fixtureBuild = 'sr-buffer-20270101.1';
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
  // The deployed Worker accepts the base fixture with a three-digit request ID.
  // Reserve 101–104 for F and 201–204 for G. Matrix IDs never exceed 45.
  const control = mode==='bundle' || mode==='replace';
  const fixtureMode = control ? 'base' : mode;
  const base = origin + '/v1/' + fixtureMode + '/';
  const match = $request.url?.startsWith(base) &&
    /^([0-9]+)\/(normal|pair|slow)\/(\d{13}-\d{1,3})$/.exec($request.url.slice(base.length));
  if (!match || !['4','16','32','64'].includes(match[1])) return finish({});
  id = match[3];
  if (control && (match[1]!=='64' || match[2]!=='normal' ||
      !(mode==='bundle' ? /-10[1-4]$/ : /-20[1-4]$/).test(id))) return finish({});
  const original = $response.headers || {};
  const fixture = Object.keys(original).find(k => k.toLowerCase() === 'x-yte-fixture');
  if (!fixture || original[fixture] !== [fixtureBuild,fixtureMode,...match.slice(1)].join('/')) return finish({});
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
      if ((mode==='local'||mode==='replace') && /^(?:content-length|transfer-encoding)$/i.test(name)) continue;
      headers[name] = original[name];
    }
    function send(output, backend) {
      const size = output ? output.byteLength : bytes;
      headers['X-YTE-Hook'] = [build,mode,id,bytes,size,start,Date.now(),backend].join('/');
      log('returning bytes=' + bytes + ' output=' + size + ' backend=' + backend);
      finish(output ? {headers,body:output} : {headers});
    }
    // Make one new backing store. Respect typed-array offsets, including subviews.
log('copy-start');
const input = ArrayBuffer.isView(body)
  ? new Uint8Array(body.buffer,body.byteOffset,bytes)
  : new Uint8Array(body);
if (input.length!==bytes || input[bytes-1]!==64) {
  log('bad-input');
  return finish({});
}
const replacement = new Uint8Array(input);
// A distinct last byte lets Safari detect a header-only pass-through.
replacement[bytes-1]=0xa5;
log('copy-ready');
send(replacement,'copy');

  } catch {
    log('hook-error');
    finish({});
  }
})();
