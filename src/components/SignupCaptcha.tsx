import { Turnstile } from "@marsidev/react-turnstile";

export function SignupCaptcha({ siteKey, onToken }: { siteKey: string; onToken: (token: string) => void }) {
  if (!siteKey) return null;
  return <div className="max-w-full overflow-x-auto"><Turnstile siteKey={siteKey} options={{ theme: "auto", language: "ru", size: "flexible" }} onSuccess={onToken} onExpire={() => onToken("")} onError={() => onToken("")} /></div>;
}