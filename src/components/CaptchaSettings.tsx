import { useEffect, useState } from "react";
import { useSystemSetting } from "@/hooks/useSystemSetting";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CaptchaSettings() {
  const { value, loading, update } = useSystemSetting<string>("turnstile_site_key", "");
  const [key, setKey] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => setKey(value), [value]);
  return <section className="space-y-3 border-y py-6"><h2 className="text-xl font-semibold">CAPTCHA регистрации</h2><p className="text-sm text-muted-foreground">Для включения защиты создайте Cloudflare Turnstile для домена сайта и включите CAPTCHA в настройках авторизации Supabase. Секретный ключ вводится только в Supabase, не в эту форму.</p><Label htmlFor="turnstile-site-key">Публичный Site Key Turnstile</Label><Input id="turnstile-site-key" value={key} maxLength={100} onChange={event => setKey(event.target.value)} autoComplete="off" /><Button disabled={loading || saving} onClick={async () => { setSaving(true); const ok = await update(key.trim()); setMessage(ok ? "Публичный ключ сохранён. Проверьте, что секретный ключ и CAPTCHA включены в Supabase." : "Не удалось сохранить ключ"); setSaving(false); }}>Сохранить</Button>{message && <p role="status" className="text-sm">{message}</p>}</section>;
}