interface Env {
  GITHUB_OAUTH_ID: string;
  GITHUB_OAUTH_SECRET: string;
  GITHUB_REPO_PRIVATE?: string;
}

const ALLOWED_ORIGINS = new Set([
  "https://novakidz.pages.dev",
  "https://ui-redesign.novakidz.pages.dev"
]);

function randomNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}

async function signState(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(signature), b => b.toString(16).padStart(2, "0")).join("");
}

async function createState(secret: string, origin: string): Promise<string> {
  const encodedOrigin = btoa(origin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  const message = Date.now().toString() + "." + randomNonce() + "." + encodedOrigin;
  return message + "." + await signState(message, secret);
}

async function validState(state: string, secret: string): Promise<string | null> {
  const parts = state.split(".");
  if (parts.length !== 4) return null;
  const [timestamp, nonce, encodedOrigin, signature] = parts;
  if (!/^\d+$/.test(timestamp) || !/^[a-f0-9]{32}$/.test(nonce)) return null;
  const age = Date.now() - Number(timestamp);
  if (age < 0 || age > 10 * 60 * 1000) return null;
  const message = timestamp + "." + nonce + "." + encodedOrigin;
  const expected = await signState(message, secret);
  if (signature.length !== expected.length) return null;
  let mismatch = 0;
  for (let i = 0; i < signature.length; i++) mismatch |= signature.charCodeAt(i) ^ expected.charCodeAt(i);
  if (mismatch !== 0) return null;
  try {
    const origin = atob(encodedOrigin.replace(/-/g, "+").replace(/_/g, "/"));
    return ALLOWED_ORIGINS.has(origin) ? origin : null;
  } catch {
    return null;
  }
}

function popup(status: string, token: string, origin: string): Response {
  const message = "authorization:github:" + status + ":" + JSON.stringify({ token });
  const html = '<!doctype html><html><body><p>Completing NovaKidz sign-in…</p><script>if (window.opener) { window.opener.postMessage(' + JSON.stringify(message) + ', ' + JSON.stringify(origin) + '); } window.close();</scr' + 'ipt></body></html>';
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/") return new Response("NovaKidz CMS authentication service is running.");

    if (url.pathname === "/auth") {
      if (url.searchParams.get("provider") !== "github") return new Response("Invalid provider", { status: 400 });
      if (!env.GITHUB_OAUTH_ID || !env.GITHUB_OAUTH_SECRET) return new Response("GitHub OAuth credentials are not configured.", { status: 500 });
      const referer = request.headers.get("Referer");
      const requestOrigin = request.headers.get("Origin");
      let origin = "";
      try {
        origin = requestOrigin ? new URL(requestOrigin).origin : (referer ? new URL(referer).origin : "");
      } catch {
        origin = "";
      }
      if (!ALLOWED_ORIGINS.has(origin)) return new Response("Unauthorized CMS origin.", { status: 403 });
      const state = await createState(env.GITHUB_OAUTH_SECRET, origin);
      const scope = env.GITHUB_REPO_PRIVATE === "1" ? "repo,user" : "public_repo,user";
      const callback = url.origin + "/callback?provider=github";
      const target = new URL("https://github.com/login/oauth/authorize");
      target.searchParams.set("client_id", env.GITHUB_OAUTH_ID);
      target.searchParams.set("redirect_uri", callback);
      target.searchParams.set("scope", scope);
      target.searchParams.set("state", state);
      return Response.redirect(target.toString(), 302);
    }

    if (url.pathname === "/callback") {
      if (url.searchParams.get("provider") !== "github") return new Response("Invalid provider", { status: 400 });
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      const origin = state ? await validState(state, env.GITHUB_OAUTH_SECRET || "") : null;
      if (!code || !origin) return new Response("OAuth state check failed. Close this window and retry.", { status: 400 });
      const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: env.GITHUB_OAUTH_ID,
          client_secret: env.GITHUB_OAUTH_SECRET,
          code,
          redirect_uri: url.origin + "/callback?provider=github"
        })
      });
      const data = await tokenResponse.json() as { access_token?: string };
      if (!tokenResponse.ok || !data.access_token) return new Response("GitHub authorization failed. Check OAuth app settings and Worker secrets.", { status: 502 });
      return popup("success", data.access_token, origin);
    }

    return new Response("Not found", { status: 404 });
  }
};