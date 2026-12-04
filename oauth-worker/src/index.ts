interface Env {
  GITHUB_OAUTH_ID: string;
  GITHUB_OAUTH_SECRET: string;
  GITHUB_REPO_PRIVATE?: string;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/g, "");
}

async function signState(nonce: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(nonce));
  return toBase64Url(new Uint8Array(signature));
}

async function verifyState(state: string | null, secret: string): Promise<boolean> {
  if (!state || !secret) return false;
  const parts = state.split(".");
  if (parts.length !== 2) return false;
  const expected = await signState(parts[0], secret);
  return expected === parts[1];
}

function popup(status: string, token = ""): Response {
  const message = "authorization:github:" + status + ":" + JSON.stringify({ token });
  const safeMessage = JSON.stringify(message).replace(/</g, "\\u003c");
  const html = `<!doctype html><html><body><p>Completing NovaKidz sign-in…</p><script>
    (function () {
      if (window.opener) {
        window.opener.postMessage(${safeMessage}, "https://novakidz.pages.dev");
        window.close();
      } else {
        document.body.textContent = "Sign-in response received. Return to the NovaKidz tab; if it has not updated, close this tab and retry.";
      }
    })();
  </script></body></html>`;
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/") return new Response("NovaKidz CMS authentication service is running.");

    if (url.pathname === "/auth") {
      if (url.searchParams.get("provider") !== "github") return new Response("Invalid provider", { status: 400 });
      if (!env.GITHUB_OAUTH_ID || !env.GITHUB_OAUTH_SECRET) return new Response("GitHub OAuth credentials are not configured.", { status: 500 });
      const bytes = new Uint8Array(32);
      crypto.getRandomValues(bytes);
      const nonce = toBase64Url(bytes);
      const state = nonce + "." + await signState(nonce, env.GITHUB_OAUTH_SECRET);
      const callback = url.origin + "/callback?provider=github";
      const target = new URL("https://github.com/login/oauth/authorize");
      target.searchParams.set("client_id", env.GITHUB_OAUTH_ID);
      target.searchParams.set("redirect_uri", callback);
      target.searchParams.set("scope", env.GITHUB_REPO_PRIVATE === "1" ? "repo,user" : "public_repo,user");
      target.searchParams.set("state", state);
      return new Response(null, {
        status: 302,
        headers: { Location: target.toString(), "Cache-Control": "no-store" }
      });
    }

    if (url.pathname === "/callback") {
      if (url.searchParams.get("provider") !== "github") return new Response("Invalid provider", { status: 400 });
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (!code || !(await verifyState(state, env.GITHUB_OAUTH_SECRET))) {
        return new Response("OAuth state check failed. Close this window and retry.", {
          status: 400, headers: { "Cache-Control": "no-store" }
        });
      }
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
      if (!tokenResponse.ok || !data.access_token) {
        return new Response("GitHub authorization failed. Check OAuth app settings and Worker secrets.", {
          status: 502, headers: { "Cache-Control": "no-store" }
        });
      }
      return popup("success", data.access_token);
    }

    return new Response("Not found", { status: 404 });
  }
};
