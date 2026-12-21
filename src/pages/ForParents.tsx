import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import LandingFooter from "@/components/LandingFooter";
import { PublicNavbar } from "@/components/PublicNavbar";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import parentImage from "@/assets/parent-support.webp.asset.json";
import { projectAsset } from "@/lib/projectAsset";
import { 
  Baby, Calendar, ClipboardList, FileText, 
  Bell, CheckCircle, ArrowRight, ChevronLeft,
  Phone, Shield, BookOpen, BarChart3, Target, UserCheck, Gamepad2
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Подбор специалиста",
    description: "Найдите педагога под конкретный запрос семьи и сначала познакомьтесь с его профилем.",
    details: ["Поиск по направлению поддержки", "Выбор организации или специалиста", "Описание, образование и опыт в профиле"],
    isNew: true
  },
  {
    icon: Calendar,
    title: "Запись на консультацию",
    description: "Выберите удобное время и сохраняйте информацию о встречах в личном кабинете.",
    details: ["Свободные дата и время", "Сведения о предстоящих встречах", "Напоминания о консультациях"]
  },
  {
    icon: ClipboardList,
    title: "Тесты развития",
    description: "Отвечайте на вопросы в спокойном темпе и возвращайтесь к результатам в кабинете.",
    details: ["Материалы с учётом возраста", "Понятное представление результатов", "Доступ специалисту только с вашего согласия"]
  },
  {
    icon: Gamepad2,
    title: "Развивающие игры",
    description: "Поддерживайте развитие дома с помощью коротких упражнений и игровых заданий.",
    details: ["Задания по пяти блокам развития", "Упражнения для разного возраста", "Отметки о прогрессе ребёнка"],
    isNew: true
  },
  {
    icon: Bell,
    title: "Уведомления",
    description: "Получайте важные новости о сопровождении, не проверяя каждый раздел вручную.",
    details: ["Предстоящие занятия и встречи", "Новые рекомендации специалистов", "Готовые документы и результаты"]
  },
  {
    icon: BookOpen,
    title: "Библиотека материалов",
    description: "Используйте материалы, которые помогают лучше понять ребёнка и применять рекомендации дома.",
    details: ["Статьи и практические руководства", "Чек-листы для повседневных ситуаций", "Материалы о развитии и сопровождении"],
    isNew: true
  },
  {
    icon: Shield,
    title: "Защита данных",
    description: "Управляйте доступом к сведениям о ребёнке и передавайте их только участникам сопровождения.",
    details: ["Согласие на доступ специалистов", "Разграничение доступа по организации", "Хранение и защита данных в РФ"]
  }
];

const steps = [
  {
    number: "1",
    title: "Зарегистрируйтесь",
    description: "Укажите ФИО, email и телефон. Регистрация занимает 1 минуту."
  },
  {
    number: "2",
    title: "Добавьте ребёнка",
    description: "Укажите данные ребёнка: имя, дату рождения, класс или группу."
  },
  {
    number: "3",
    title: "Свяжитесь со специалистом",
    description: "Передайте код ребёнка в организацию или педагогу. При необходимости запишитесь на консультацию."
  },
  {
    number: "4",
    title: "Пользуйтесь",
    description: "Проходите тесты, заполняйте чек-листы, изучайте статьи и играйте в развивающие игры."
  }
];

const parentsFaq = [
  {
    q: "Сколько стоит личный кабинет родителя?",
    a: "Личный кабинет родителя на платформе universum. полностью бесплатен. Регистрация, тесты развития, доступ к результатам ППк и запись на консультации — без оплаты."
  },
  {
    q: "Как записаться к психологу или логопеду через universum.?",
    a: "После регистрации добавьте ребёнка, выберите специалиста по проблематике, организации или ФИО и забронируйте удобное время. Подтверждение придёт на email."
  },
  {
    q: "Безопасно ли передавать данные ребёнка?",
    a: "Да. Платформа соответствует ФЗ-152, данные хранятся в РФ, шифруются, а вы сами решаете, какую информацию открывать специалистам."
  },
  {
    q: "С какого возраста можно проходить тесты развития?",
    a: "Тесты развития доступны с раннего возраста — от 0 месяцев. Система автоматически подбирает методику по возрасту ребёнка."
  }
];

export default function ForParents() {
  useSeoMeta({
    title: "Личный кабинет родителя — тесты развития, запись к психологу | universum.",
    description: "universum. для родителей, в том числе детей с РАС и ОВЗ: история сопровождения, взаимодействие с психологом и логопедом, результаты ППк и пример родительского теста.",
    canonical: "/for-parents",
    keywords: "личный кабинет родителя, развитие ребёнка, РАС, ОВЗ, сопровождение детей с аутизмом, дети с ограниченными возможностями здоровья, ППк родителям, стиль родительства",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Личный кабинет родителя universum.",
        serviceType: "Психолого-педагогическое сопровождение семьи",
        provider: {
          "@type": "Organization",
          name: "Universum",
          url: "https://unvrsm.ru"
        },
        areaServed: { "@type": "Country", name: "Россия" },
        audience: { "@type": "Audience", audienceType: "Родители детей и подростков" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "RUB",
          availability: "https://schema.org/InStock"
        },
        url: "https://unvrsm.ru/for-parents"
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: parentsFaq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a }
        }))
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: "https://unvrsm.ru/" },
          { "@type": "ListItem", position: 2, name: "Для родителей", item: "https://unvrsm.ru/for-parents" }
        ]
      }
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar currentPage="parents" />

      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-8 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ChevronLeft className="h-4 w-4" />
            На главную
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-2xl bg-pink-500/20 flex items-center justify-center">
              <Baby className="h-8 w-8 text-pink-600" />
            </div>
            <div>
              <Badge variant="secondary" className="mb-2 bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300">
                Для родителей
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold">
                Личный кабинет родителя
              </h1>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
            Следите за развитием ребёнка, записывайтесь на консультации к специалистам 
            и получайте рекомендации — всё в одном месте.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/parent-auth">
              <Button size="lg" className="gap-2 bg-pink-600 hover:bg-pink-700">
                Создать кабинет
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="mt-6 flex items-center gap-2">
            <Badge variant="outline" className="text-green-600 border-green-600">
              <CheckCircle className="h-3 w-3 mr-1" />
              Бесплатно
            </Badge>
            <span className="text-sm text-muted-foreground">
              Личный кабинет родителя полностью бесплатен
            </span>
          </div>
          <img src={projectAsset(parentImage)} alt="Мама с ребёнком: дневник, наблюдения, рекомендации, прогресс и консультации" width="1360" height="768" className="mx-auto mt-6 w-full max-w-3xl h-auto" />
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Как это работает</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="h-12 w-12 rounded-full bg-pink-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-pink-600">{step.number}</span>
                </div>
                <h3 className="font-medium mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4"><div className="container mx-auto max-w-6xl space-y-4"><h2 className="text-2xl font-bold">Поддержка семей, в том числе с детьми с РАС и ОВЗ</h2><p className="text-muted-foreground leading-relaxed">universum. помогает родителям и специалистам согласованно сопровождать ребёнка с расстройствами аутистического спектра (РАС) или ограниченными возможностями здоровья (ОВЗ): видеть историю работы, обсуждать рекомендации ППк и отслеживать развитие.</p><p className="text-sm text-muted-foreground">РАС и ОВЗ не означают одно и то же. Программу сопровождения определяют специалисты с учётом потребностей ребёнка и рекомендаций ПМПК. Платформа не ставит диагнозы и не заменяет медицинскую помощь.</p><Button asChild variant="outline"><Link to="/parent-test">Попробовать тест «Стиль моего родительства»</Link></Button></div></section>
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Возможности личного кабинета</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Всё необходимое для взаимодействия со специалистами и поддержки ребёнка дома — с понятными действиями на каждом этапе.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="relative overflow-hidden">
                {(feature as any).isNew && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 hover:bg-green-600 text-white text-[10px] px-2">NEW</Badge>
                  </div>
                )}
                <CardHeader>
                  <div className="h-10 w-10 rounded-lg bg-pink-500/10 flex items-center justify-center mb-2">
                    <feature.icon className="h-5 w-5 text-pink-600" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  <ul className="mt-4 space-y-2">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation booking */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Запись на консультацию</h2>
              <p className="text-muted-foreground mb-6">
                Найдите подходящего специалиста и запишитесь на удобное время. 
                Вы можете искать:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">По проблеме ребёнка</span>
                    <p className="text-sm text-muted-foreground">Система подберёт специалистов, работающих с выявленной проблематикой на основе ваших тестов и протоколов</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">По организации</span>
                    <p className="text-sm text-muted-foreground">Выберите школу или центр и посмотрите доступных специалистов</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium">По специалисту</span>
                    <p className="text-sm text-muted-foreground">Откройте профиль педагога с описанием, образованием и направлениями работы</p>
                  </div>
                </li>
              </ul>
            </div>
            <Card className="bg-gradient-to-br from-pink-500/10 to-pink-600/5 border-pink-500/20">
              <CardContent className="p-8 text-center">
                <Phone className="h-12 w-12 mx-auto mb-4 text-pink-600" />
                <h3 className="text-lg font-medium mb-2">Онлайн-запись</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Выберите специалиста, дату и время — подтверждение придёт на email
                </p>
                <Link to="/parent-auth">
                  <Button className="bg-pink-600 hover:bg-pink-700">
                    Записаться
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h2 className="text-2xl font-bold mb-4">Ваши данные защищены</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Мы соблюдаем все требования ФЗ-152 о персональных данных. 
            Вы сами решаете, какую информацию предоставить специалистам.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Badge variant="outline" className="py-2 px-4">
              <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
              Шифрование данных
            </Badge>
            <Badge variant="outline" className="py-2 px-4">
              <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
              Хранение в РФ
            </Badge>
            <Badge variant="outline" className="py-2 px-4">
              <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
              Контроль доступа
            </Badge>
          </div>
        </div>
      </section>

      {/* FAQ for SEO */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Частые вопросы родителей</h2>
          <div className="space-y-4">
            {parentsFaq.map((item) => (
              <Card key={item.q}>
                <CardHeader>
                  <CardTitle className="text-base">{item.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-pink-500/5">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-2xl font-bold mb-4">Создайте личный кабинет</h2>
          <p className="text-muted-foreground mb-6">
            Регистрация занимает 1 минуту. Это бесплатно.
          </p>
          <Link to="/parent-auth">
            <Button size="lg" className="bg-pink-600 hover:bg-pink-700">
              Зарегистрироваться
            </Button>
          </Link>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
