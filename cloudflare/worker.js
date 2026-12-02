// Serves the static export (out/) on Cloudflare Workers and adds what
// next.config.ts does on a Node server: security headers, the Markdown twin
// of the homepage for agents that ask for it, and the Link/Vary headers on /.

const SITE = "https://me.devshipit.com";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isHome = url.pathname === "/";
    const wantsMarkdown = (request.headers.get("accept") || "").includes("text/markdown");

    let response;
    if (isHome && wantsMarkdown) {
      response = await env.ASSETS.fetch(new Request(new URL("/index.md", url), request));
    } else {
      response = await env.ASSETS.fetch(request);
    }

    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
    if (isHome) {
      headers.set("Vary", "Accept");
      headers.set(
        "Link",
        `<${SITE}/index.md>; rel="alternate"; type="text/markdown", <${SITE}/llms.txt>; rel="describedby"`,
      );
    }
    if (url.pathname === "/index.md" || (isHome && wantsMarkdown)) {
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      headers.set("Link", `<${SITE}/>; rel="canonical"`);
      headers.set("X-Robots-Tag", "noindex");
    }
    if (url.pathname === "/llms.txt") headers.set("Content-Type", "text/plain; charset=utf-8");

    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};

export default worker;
