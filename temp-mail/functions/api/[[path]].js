export async function onRequest(context) {
  const url = new URL(context.request.url);
  const f = url.searchParams.get('f') || '';
  const allowed = ['get_email_address', 'check_email', 'fetch_email', 'get_email_list'];
  if (!allowed.includes(f)) {
    return new Response(JSON.stringify({ error: 'bad request' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }
  const target = 'https://api.guerrillamail.com/ajax.php' + url.search;
  const res = await fetch(target, {
    headers: {
      accept: 'application/json',
      'user-agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36',
    },
  });
  const body = await res.text();
  return new Response(body, {
    status: res.status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
