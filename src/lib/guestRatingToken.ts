const STORAGE_KEY = "universum.guest-rating-key.v1";
let sessionToken: string | null = null;

export function getGuestRatingToken(): string {
  if (sessionToken) return sessionToken;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && /^[a-f0-9]{64}$/.test(saved)) { sessionToken = saved; return saved; }
  } catch { /* Private browsing can disable storage. */ }
  sessionToken = Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, "0")).join("");
  try { localStorage.setItem(STORAGE_KEY, sessionToken); } catch { /* Keep the key only for this session. */ }
  return sessionToken;
}