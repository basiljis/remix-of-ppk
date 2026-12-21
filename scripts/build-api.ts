export const DEFAULT_BUILD_SUPABASE_URL = "https://oxyjmeslnmhewlpgzlmf.supabase.co";

type BuildEnvironment = Record<string, string | undefined>;

/**
 * Сборка не должна обращаться к API-прокси самого ещё не развёрнутого сайта.
 * VITE_SUPABASE_URL остаётся адресом браузерного клиента, но здесь не используется.
 */
export function getBuildSupabaseUrl(env: BuildEnvironment = process.env) {
  const configuredUrl = env.SUPABASE_BUILD_URL?.trim();
  return (configuredUrl || DEFAULT_BUILD_SUPABASE_URL).replace(/\/+$/, "");
}
