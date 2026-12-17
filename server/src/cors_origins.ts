// The web app is same-origin, so only our own public URLs may read responses
// cross-origin. `origin: true` would let any website do it with cookies.
export function corsOrigins(env: NodeJS.ProcessEnv = process.env): string[] {
  return [env.APP_URL, env.PUBLIC_APP_URL].flatMap((url) =>
    url && URL.canParse(url) ? [new URL(url).origin] : [],
  );
}
