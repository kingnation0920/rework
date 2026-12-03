export type SupabaseEnv = {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_WORK_APP_URL?: string;
};

export type RedirectLocation = Pick<Location, 'origin' | 'pathname'>;

export function hasSupabaseConfig(env: SupabaseEnv): boolean {
  return Boolean(env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY);
}

export function getMagicLinkRedirectUrl(location: RedirectLocation, env: SupabaseEnv = {}): string {
  if (env.VITE_WORK_APP_URL) {
    return env.VITE_WORK_APP_URL;
  }

  if (location.pathname.startsWith('/work')) {
    return `${location.origin}/work`;
  }

  return `${location.origin}/work`;
}
