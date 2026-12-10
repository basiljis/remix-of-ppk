import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { contactRequestSchema } from "@/lib/publicForms";

export function ContactRequestForm() {
  const [values, setValues] = useState({ fullName: "", email: "", message: "", consent: false });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const result = contactRequestSchema.safeParse(values);
    if (!result.success) { setError(result.error.issues[0]?.message || "Проверьте поля"); return; }
    setPending(true); setError("");
    try {
      const { error: failure } = await supabase.rpc("submit_contact_request", {
        p_full_name: result.data.fullName, p_email: result.data.email,
        p_message: result.data.message, p_consent: result.data.consent,
      });
      if (failure) throw failure;
      setSent(true);
    } catch { setError("Не удалось отправить обращение. Попробуйте ещё раз."); }
    finally { setPending(false); }
  }
  if (sent) return <div role="status" className="space-y-3"><p>Обращение принято. Ответ направим на указанную почту.</p><Button variant="outline" onClick={() => { setSent(false); setValues({ fullName: "", email: "", message: "", consent: false }); }}>Новое обращение</Button></div>;
  return <form onSubmit={submit} className="space-y-4">
    <div className="space-y-2"><Label htmlFor="contact-name">Ваше имя</Label><Input id="contact-name" autoComplete="name" maxLength={100} value={values.fullName} onChange={e => setValues({ ...values, fullName: e.target.value })} required /></div>
    <div className="space-y-2"><Label htmlFor="contact-email">Почта для ответа</Label><Input id="contact-email" type="email" autoComplete="email" maxLength={255} value={values.email} onChange={e => setValues({ ...values, email: e.target.value })} required /></div>
    <div className="space-y-2"><Label htmlFor="contact-message">Ваше обращение</Label><Textarea id="contact-message" maxLength={2000} rows={4} value={values.message} onChange={e => setValues({ ...values, message: e.target.value })} required /><p className="text-xs text-muted-foreground">Не указывайте персональные данные детей и сведения о здоровье.</p></div>
    <div className="flex items-start gap-2"><Checkbox id="contact-consent" checked={values.consent} onCheckedChange={checked => setValues({ ...values, consent: checked === true })} /><Label htmlFor="contact-consent" className="text-sm leading-relaxed">Согласен на обработку данных для ответа на обращение. <Link to="/privacy-policy" className="text-primary underline">Политика конфиденциальности</Link></Label></div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="submit" disabled={pending} className="w-full">{pending ? "Отправляем…" : "Отправить обращение"}</Button>
  </form>;
}