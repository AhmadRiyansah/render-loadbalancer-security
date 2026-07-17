// Cloudflare Worker - Load Balancer & Security Proxy
// Kode ini juga di-deploy langsung di Cloudflare dashboard (Workers & Pages)

const INSTANCES = [
  "https://loadbalancer-instance-1.vercel.app",
  "https://loadbalancer-instance-2.vercel.app",
  "https://loadbalancer-instance-3.vercel.app"
];

let currentIndex = 0;

// Kredensial Grafana Loki - JANGAN taruh token asli di sini.
// Simpan token asli sebagai Secret di Cloudflare dashboard (Settings > Variables).
const LOKI_URL = "https://logs-prod-032.grafana.net/loki/api/v1/push";
const LOKI_USER = "1674771";
const LOKI_TOKEN = "GANTI_DENGAN_TOKEN_ASLI_DI_CLOUDFLARE_DASHBOARD";

async function sendToGrafana(logData) {
  const auth = btoa(`${LOKI_USER}:${LOKI_TOKEN}`);
  const payload = {
    streams: [
      {
        stream: { job: "cloudflare-worker", app: "loadbalancer-security" },
        values: [[`${Date.now() * 1000000}`, JSON.stringify(logData)]]
      }
    ]
  };
  try {
    await fetch(LOKI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Basic ${auth}` },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.log("Gagal kirim log ke Grafana:", err.message);
  }
}

export default {
  async fetch(request, env, ctx) {
    const targetInstance = INSTANCES[currentIndex];
    currentIndex = (currentIndex + 1) % INSTANCES.length;

    const url = new URL(request.url);
    const targetUrl = targetInstance + url.pathname + url.search;

    const logData = {
      timestamp: new Date().toISOString(),
      method: request.method,
      path: url.pathname,
      target: targetInstance,
      clientIP: request.headers.get("cf-connecting-ip") || "unknown"
    };

    ctx.waitUntil(sendToGrafana(logData));

    const response = await fetch(targetUrl, {
      method: request.method,
      headers: request.headers,
      body: request.method !== "GET" && request.method !== "HEAD" ? request.body : undefined
    });

    const newHeaders = new Headers(response.headers);
    newHeaders.set("X-Content-Type-Options", "nosniff");
    newHeaders.set("X-Frame-Options", "DENY");
    newHeaders.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
    newHeaders.set("X-Proxied-By", "Cloudflare-Worker-LoadBalancer");

    return new Response(response.body, {
      status: response.status,
      headers: newHeaders
    });
  }
};