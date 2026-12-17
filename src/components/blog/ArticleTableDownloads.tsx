import { useMemo } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadArticleCsv } from "@/lib/articleCsv";

export function ArticleTableDownloads({ html, slug }: { html: string; slug: string }) {
  const tables = useMemo(() => {
    if (typeof DOMParser === "undefined") return [];
    const document = new DOMParser().parseFromString(html, "text/html");
    return Array.from(document.querySelectorAll("table")).map(table => ({ title: table.caption?.textContent?.trim(), rows: Array.from(table.rows).map(row => Array.from(row.cells).map(cell => cell.textContent?.trim() || "")) }));
  }, [html]);
  if (!tables.length) return null;
  return <section className="my-8 space-y-3 print:hidden"><h2 className="text-lg font-semibold">Таблицы для скачивания</h2><div className="flex flex-wrap gap-3">{tables.map((table, index) => <Button key={index} variant="outline" onClick={() => downloadArticleCsv(table.rows, `${slug}-table-${index + 1}.csv`)}><Download className="h-4 w-4 mr-2" />{table.title || `Таблица ${index + 1}`} (.csv)</Button>)}</div></section>;
}