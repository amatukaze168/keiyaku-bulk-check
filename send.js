export async function onRequest(context) {
  const req = context.request;
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
  const headers = { "content-type": req.headers.get("content-type") || "application/json" };
  const ua = req.headers.get("user-agent"); if (ua) headers["user-agent"] = ua;
  const ip = req.headers.get("cf-connecting-ip"); if (ip) headers["x-forwarded-for"] = ip;
  const cache = req.headers.get("x-umami-cache"); if (cache) headers["x-umami-cache"] = cache;
  const res = await fetch("https://gateway.umami.is/api/send", { method: "POST", headers, body: await req.text() });
  return new Response(res.body, { status: res.status, headers: { "content-type": res.headers.get("content-type") || "application/json" } });
}
