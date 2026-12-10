import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function ContactRequestsPanel() {
  const client = useQueryClient();
  const { toast } = useToast();
  const { data, isLoading, error } = useQuery({ queryKey: ["contact-requests"], queryFn: async () => {
    const result = await supabase.from("contact_requests").select("*").order("created_at", { ascending: false }).limit(100);
    if (result.error) throw result.error;
    return result.data;
  } });
  return <section className="space-y-4"><h2 className="text-xl font-semibold">Обращения с сайта</h2>
    {isLoading && <p>Загрузка обращений…</p>}{error && <p role="alert">Не удалось загрузить обращения.</p>}
    {data?.length === 0 && <p className="text-muted-foreground">Обращений пока нет.</p>}
    {data?.map(item => <article key={item.id} className="border-b py-4 space-y-2">
      <div className="flex flex-wrap justify-between gap-2"><h3 className="font-medium">{item.full_name}</h3><span className="text-sm text-muted-foreground">{new Date(item.created_at).toLocaleDateString("ru-RU")} · {item.status === "new" ? "Новое" : "Обработано"}</span></div>
      <p className="text-sm">{item.email}</p><p className="whitespace-pre-wrap break-words">{item.message}</p>
      {item.status === "new" && <Button variant="outline" size="sm" onClick={async () => {
        const result = await supabase.from("contact_requests").update({ status: "done" }).eq("id", item.id);
        if (result.error) toast({ title: "Не удалось обновить обращение", variant: "destructive" });
        else await client.invalidateQueries({ queryKey: ["contact-requests"] });
      }}>Отметить обработанным</Button>}
    </article>)}
  </section>;
}