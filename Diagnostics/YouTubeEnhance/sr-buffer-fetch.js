// Generated Shadowrocket diagnostic. Fixed synthetic data only. sr-buffer-20270101.6
// Request hook only. Never derive the internal Worker URL from the browser request.
(() => {
  const mode = 'fetch';
  const build = 'sr-buffer-20270101.6';
  const fixtureBuild = 'sr-buffer-20270101.1';
  const origin = 'https://youtube-enhance-buffer-probe.hermanworkstk.workers.dev';
  const outer = 'https://youtube-enhance-buffer-probe.hermanworkstk.workers.dev';
  const start = Date.now();
  const path = outer + '/v1/' + mode + '/64/normal/';
  const id = typeof $request !== 'undefined' && $request.url?.startsWith(path)
    ? $request.url.slice(path.length) : '';
  const validId = /^\d{13}-30[1-4]$/;
  if (typeof $task !== 'undefined' || typeof $response !== 'undefined' || !validId.test(id)) {
    return $done({});
  }
  const fixture = 'base/64/normal/' + id;
  const marker = fixtureBuild + '/' + fixture;
  const bytes = 235 + 64 * 65540;
  let timer, done=false, received=false;
  function log(event) {
    try { console.log('[YT-BUFFER] build=' + build + ' mode=' + mode + ' id=' + id + ' event=' + event); }
    catch { /* Logging is optional. */ }
  }
  function header(headers,name) {
    const key = Object.keys(headers || {}).find(k => k.toLowerCase()===name);
    return key && headers[key];
  }
  function finish(result) {
    if (done) return;
    done=true;
    try { if (timer!==undefined) clearTimeout(timer); } catch { /* Still complete once. */ }
    // The shared Local wrapper uses an empty completion on failure. Never forward
    // the outer diagnostic URL or report success without a verified result.
    const response = result.response || {status:502,headers:{'Cache-Control':'no-store'},body:''};
    try { $done({response}); } catch { log('native-completion-failed'); }
  }
  function fail(event,status=502) {
    if (done) return;
    log(event);
    finish({response:{status,headers:{'Cache-Control':'no-store'},body:''}});
  }
  function send(output,backend) {
    if (done) return;
    const size = output.byteLength;
    const headers = {
      'Cache-Control':'no-store','Content-Type':'application/octet-stream',
      'X-YTE-Fixture':marker,
      'X-YTE-Hook':[build,mode,id,bytes,size,start,Date.now(),backend].join('/'),
    };
    log('returning bytes=' + bytes + ' output=' + size + ' backend=' + backend);
    finish({response:{status:200,headers,body:output}});
  }
  function callback(error,reply,data) {
    if (done || received) return;
    received=true;
    log('callback');
    try {
      if (error || (reply?.status ?? reply?.statusCode)!==200) return fail('fetch-failed');
      if (header(reply.headers,'x-yte-fixture')!==marker ||
          !/^application\/octet-stream(?:;|$)/i.test(header(reply.headers,'content-type') || '')) {
        return fail('invalid-fixture');
      }
      if (data?.byteLength!==bytes) return fail('bad-input');
      // Keep the native binary backing store, including the exact range of any view.
      const body = ArrayBuffer.isView(data) ? new Uint8Array(data.buffer,data.byteOffset,bytes)
        : Object.prototype.toString.call(data)==='[object ArrayBuffer]' ? new Uint8Array(data) : null;
      if (!body || body.length!==bytes) return fail('bad-input');
      log('received');
      send(body,'fetch-pass');
    } catch { fail('hook-error'); }
  }
  log('entered');
  try {
    if ($request.method!=='POST' || header($request.headers,'origin')!==outer ||
        header($request.headers,'x-yte-probe')!==fixtureBuild) return fail('invalid-request',403);
    // Limit the whole operation, including async filtering. The deadline cannot
    // abort the native transport. Ignore any callback after completion.
    timer=setTimeout(()=>fail('deadline',504),15000);
    log('dispatch');
    $httpClient.post({
      url:origin + '/v1/' + fixture,
      headers:{Origin:origin,'X-YTE-Probe':fixtureBuild,'Accept-Encoding':'identity'},
      'binary-mode':true,'auto-cookie':false,'auto-redirect':false,timeout:12,
    },callback);
  } catch { if (!received) fail('dispatch-failed'); }
})();
