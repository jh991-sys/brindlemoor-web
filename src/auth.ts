export function loginRedirectUrl(returnTo: string): string {
  // Safari drops the fragment on 302; use an absolute path and encode fully.
  const safe = encodeURIComponent(returnTo);
  return "/login?returnTo=" + safe + "&v=2";
}
