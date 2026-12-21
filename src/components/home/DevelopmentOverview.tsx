import { Link } from "react-router-dom";
import { Brain, Heart, Hand, MessagesSquare, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import image from "@/assets/development-blocks.webp.asset.json";
import { projectAsset } from "@/lib/projectAsset";

const blocks = [
  { icon: MessagesSquare, title: "Речь и коммуникация", text: "Понимать речь, выражать мысли и общаться." },
  { icon: Brain, title: "Интеллект", text: "Развивать внимание, память и мышление." },
  { icon: Hand, title: "Моторика", text: "Движения, координация и повседневные навыки." },
  { icon: Heart, title: "Эмоции и поведение", text: "Замечать чувства и учиться саморегуляции." },
  { icon: Users, title: "Социализация", text: "Взаимодействовать со сверстниками и взрослыми." },
];

export function DevelopmentOverview() {
  return <section className="py-6 md:py-8 px-4" aria-labelledby="development-heading">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-6"><h2 id="development-heading" className="text-3xl md:text-4xl font-bold mb-3">Пять блоков развития ребёнка</h2><p className="text-muted-foreground max-w-2xl mx-auto">Целостный взгляд на развитие помогает семье и специалистам видеть сильные стороны ребёнка и планировать поддержку.</p></div>
      <div className="grid lg:grid-cols-[1.4fr_1fr] items-center gap-6 lg:gap-10">
        <img src={projectAsset(image)} alt="Ребёнок и пять направлений: речь, интеллект, моторика, эмоции и социализация" width="1360" height="768" className="w-full h-auto" loading="lazy" />
        <div><ul className="space-y-4">{blocks.map(({ icon: Icon, title, text }) => <li key={title} className="flex gap-3"><Icon className="h-5 w-5 text-primary shrink-0 mt-0.5" /><div><h3 className="font-semibold">{title}</h3><p className="text-sm text-muted-foreground mt-1">{text}</p></div></li>)}</ul><Button asChild variant="link" className="px-0 mt-4 h-auto whitespace-normal text-left"><Link to="/blog/5-blokov-razvitiya-rebenka">Научная основа пяти блоков — в блоге<ArrowRight className="h-4 w-4 ml-2 shrink-0" /></Link></Button></div>
      </div>
    </div>
  </section>;
}