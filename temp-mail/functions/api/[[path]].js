export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname.replace(/^\/api/, '');
  const target = 'https://api.mail.tm' + path + url.search;
  const headers = new Headers();
  const ct = context.request.headers.get('content-type');
  if (ct) headers.set('content-type', ct);
  const auth = context.request.headers.get('authorization');
  if (auth) headers.set('authorization', auth);
  headers.set('accept', 'application/json');
  headers.set('user-agent', 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36');
  const init = { method: context.request.method, headers };
  if (!['GET', 'HEAD'].includes(context.request.method)) {
    init.body = await context.request.text();
  }
  const res = await fetch(target, init);
  const body = await res.text();
  return new Response(body, {
    status: res.status,
    headers: { 'content-type': res.headers.get('content-type') || 'application/json' },
  });
}
