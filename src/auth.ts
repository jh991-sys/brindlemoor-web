export function loginRedirectUrl(returnTo: string): string {
  return "/login?returnTo=" + encodeURIComponent(returnTo);
}
