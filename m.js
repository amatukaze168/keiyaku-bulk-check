export async function onRequest() {
  const res = await fetch("https://cloud.umami.is/script.js");
  return new Response(res.body, { status: res.status, headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
