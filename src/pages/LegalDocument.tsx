import { Link, useParams } from "react-router-dom";
import { getLegalDocument, getLegalSection } from "@/data/legalSections";
import { PublicNavbar } from "@/components/PublicNavbar";
import LandingFooter from "@/components/LandingFooter";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import { Button } from "@/components/ui/button";
import { PrintButton } from "@/components/PrintButton";
import { ExternalLink } from "lucide-react";

export default function LegalDocument() {
  const { sectionId = "", documentId = "" } = useParams();
  const section = getLegalSection(sectionId);
  const doc = getLegalDocument(sectionId, documentId);
  useSeoMeta({ title: doc ? `${doc.title} | universum.` : "Документ не найден | universum.", description: doc?.description || "Документ нормативной базы не найден.", canonical: `/legal/${sectionId}/documents/${documentId}` });
  const hasSource = !!doc && /^https?:\/\//.test(doc.url);
  return <div className="min-h-screen flex flex-col bg-background"><PublicNavbar currentPage="legal" showSecondaryNav={false} />
    <main className="flex-1 pt-24 pb-16 px-4 print-area"><div className="container mx-auto max-w-4xl">
      <nav className="text-sm text-muted-foreground mb-6 print:hidden"><Link to="/legal">Нормативная база</Link> / <Link to={`/legal/${sectionId}`}>{section?.shortTitle || "Документы"}</Link></nav>
      {!doc ? <h1 className="text-2xl font-semibold">Документ не найден</h1> : <>
        <h1 className="text-2xl md:text-3xl font-bold mb-4">{doc.title}</h1>
        {doc.meta && <p className="text-sm text-muted-foreground mb-4">{doc.meta}</p>}
        <p className="leading-relaxed mb-6">{doc.description}</p>
        <div className="flex flex-wrap gap-3 mb-8 print:hidden"><PrintButton />{hasSource && <Button asChild variant="outline" size="sm"><a href={doc.url} target="_blank" rel="noopener noreferrer">Исходный документ <ExternalLink className="ml-2 h-4 w-4" /></a></Button>}</div>
        <section className="space-y-5"><h2 className="text-xl font-semibold">Что это означает для работы в universum.</h2>
          {doc.excerpts?.length ? doc.excerpts.map(ex => <div key={ex.label} className="space-y-2 border-b pb-5"><h3 className="font-medium">{ex.label}</h3><blockquote className="border-l-2 border-primary pl-4 text-muted-foreground">{ex.text}</blockquote><p>{ex.applies}</p></div>) : <>
            <p>Этот материал относится к разделу «{section?.shortTitle}». Он помогает специалистам и администрации ориентироваться в требованиях при организации сопровождения ребёнка.</p>
            <p>В universum. можно вести карточку ребёнка, оформлять протоколы и заключения ППк и планировать работу специалистов. Применимость конкретных требований проверяется по исходному документу с учётом задач организации.</p>
          </>}
          <p className="text-sm text-muted-foreground">Пояснения не заменяют действующую редакцию документа. Научные публикации и методические сводки не являются нормативными актами.</p>
          {hasSource ? <p className="break-all text-sm">Источник: <a href={doc.url} className="text-primary underline">{doc.url}</a></p> : <p className="text-sm text-muted-foreground">Это справочная сводка, а не отдельный нормативный акт. Ссылку на единый исходный документ не приводим.</p>}
        </section>
      </>}
    </div></main><LandingFooter /></div>;
}