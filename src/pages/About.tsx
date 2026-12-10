import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import LandingFooter from "@/components/LandingFooter";
import { PublicNavbar } from "@/components/PublicNavbar";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import {
  Heart, Shield, Users, Target, Award, BookOpen, ArrowRight
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Забота о каждом ребёнке",
    description: "Мы создаём инструменты, которые помогают специалистам уделять больше внимания детям, а не бумагам."
  },
  {
    icon: Shield,
    title: "Безопасность данных",
    description: "Соответствие ФЗ-152, хранение в РФ, шифрование и строгий контроль доступа к персональным данным."
  },
  {
    icon: Users,
    title: "Командная работа",
    description: "Объединяем специалистов, организации и родителей в единое пространство для эффективного взаимодействия."
  },
  {
    icon: Target,
    title: "Доказательный подход",
    description: "Методики Минздрава РФ, соответствие Приказу ДОНМ №666, научно обоснованные инструменты оценки."
  }
];

const milestones = [
  { year: "2024", text: "Создан первый прототип universum. Идея и прототип представлены в Московском инновационном кластере." },
  { year: "2026", text: "universum. вошёл в топ-100 проектов конкурса КИВО 2026 — Конкурса инноваций в образовании." },
];

export default function About() {
  useSeoMeta({
    title: "О платформе — universum.",
    description: "universum. — экосистема для психологов, школ, центров и родителей. Автоматизация ППк, карты развития и аналитика для эффективной поддержки детей.",
    canonical: "/about",
    keywords: "universum, о платформе, ППк автоматизация, поддержка развития детей, ЦППМСП",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "universum.",
        url: "https://unvrsm.ru",
        logo: "https://unvrsm.ru/og-image.png",
        description: "Платформа для комплексной поддержки и развития детей",
        address: {
          "@type": "PostalAddress",
          addressCountry: "RU",
          addressLocality: "Москва"
        },
        sameAs: [
          "https://t.me/universum_platform",
          "https://vk.com/universum_platform"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Главная",
            item: "https://unvrsm.ru/"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "О платформе",
            item: "https://unvrsm.ru/about"
          }
        ]
      }
    ]
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicNavbar currentPage="other" />

      <div className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Технологии на благо <span className="text-primary">каждого ребёнка</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              universum. — платформа, которая объединяет специалистов, организации и родителей
              для комплексной поддержки развития детей.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/for-organizations">
                <Button size="lg">
                  Узнать больше о решении для организаций <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg">Посмотреть возможности платформы</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <Award className="h-10 w-10 text-primary mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Наша миссия</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Сделать качественную помощь в развитии доступной каждому ребёнку в России,
                освободив специалистов от рутины документооборота.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl space-y-5">
            <h2 className="text-2xl md:text-3xl font-bold">Почему появился universum.</h2>
            <p className="text-muted-foreground leading-relaxed">Образование становится цифровым, но информация о ребёнке часто остаётся разрозненной: часть — у родителей, часть — у педагогов, психолога или логопеда. Чтобы понять общую картину и договориться о помощи, приходится собирать документы и повторять одни и те же вопросы.</p>
            <p className="text-muted-foreground leading-relaxed">Психологической службе нужны простые инструменты, которые не добавляют бумажной работы. Так возникла идея единого пространства, где родители, педагоги и специалисты могут действовать согласованно — каждый в пределах своего доступа.</p>
            <p className="text-muted-foreground leading-relaxed">universum. объединяет ключевые сервисы вокруг карточки ребёнка, чтобы поддержка учитывала его потребности, а история сопровождения не терялась между отдельными этапами работы. Первый прототип создан в 2024 году.</p>
          </div>
        </section>

        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Автор проекта</h2>
            <h3 className="text-xl font-semibold">Загладин Василий Сергеевич</h3>
            <p className="text-muted-foreground leading-relaxed">15 лет работы в системе психологической службы Москвы. Три проекта автора получили статус городских информационных систем.</p>
            <p className="text-muted-foreground leading-relaxed">В основе universum. — опыт практической работы службы и стремление помочь специалистам больше времени уделять детям, а не переносу данных между документами.</p>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Наши ценности</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((v) => (
                <Card key={v.title} className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <v.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{v.title}</h3>
                        <p className="text-sm text-muted-foreground">{v.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Button asChild variant="link" className="mt-6 px-0">
              <Link to="/blog/universum-top-100-kivo-2026">Новость о топ-100 КИВО 2026 <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
              <BookOpen className="inline h-7 w-7 mr-2 text-primary" />
              Этапы развития
            </h2>
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {m.year.slice(2)}
                    </div>
                    {i < milestones.length - 1 && <div className="w-px h-8 bg-border mt-1" />}
                  </div>
                  <div className="pt-2">
                    <span className="font-semibold text-sm text-primary">{m.year}</span>
                    <p className="text-muted-foreground">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Присоединяйтесь</h2>
            <p className="text-muted-foreground mb-6">
              Начните использовать universum. для вашей организации уже сегодня.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/auth">
                <Button size="lg">Начать работу</Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">Тарифы</Button>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <LandingFooter />
    </div>
  );
}
