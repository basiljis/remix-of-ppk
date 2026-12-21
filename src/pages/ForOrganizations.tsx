import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import LandingFooter from "@/components/LandingFooter";
import { PublicNavbar } from "@/components/PublicNavbar";
import { CommercialOfferRequestForm } from "@/components/CommercialOfferRequestForm";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import { ORG_BASE_PRICES, getOrgPrice, isOrgPromoActive, formatPromoDeadline } from "@/lib/promo";
import organizationImage from "@/assets/organization-clean.webp.asset.json";
import { projectAsset } from "@/lib/projectAsset";
import { 
  Building2, Users, ClipboardList, Calendar, BarChart3, 
  Shield, FileText, UserCheck, CheckCircle, ArrowRight,
  Settings, Bell, ChevronLeft, PlayCircle
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "Протоколы ППк",
    description: "Автоматизированное ведение психолого-педагогических консилиумов. Генерация заключений по чек-листам, соответствующим приказу ДОНМ №666."
  },
  {
    icon: Calendar,
    title: "Журнал учёта занятий",
    description: "Полный контроль расписания специалистов. Учёт посещаемости, групповые и индивидуальные занятия."
  },
  {
    icon: Users,
    title: "Управление сотрудниками",
    description: "Гибкая система ролей: директор, администратор организации, специалисты. Настройка прав доступа."
  },
  {
    icon: BarChart3,
    title: "Аналитика и отчёты",
    description: "Статистика по организации, нагрузка специалистов, динамика показателей. Экспорт в Excel."
  },
  {
    icon: FileText,
    title: "Карты детей",
    description: "Централизованное хранение информации о развитии детей. История протоколов и рекомендаций."
  },
  {
    icon: UserCheck,
    title: "Контроль качества",
    description: "KPI специалистов, отслеживание выполнения рекомендаций, контроль сроков."
  },
  {
    icon: Bell,
    title: "Уведомления",
    description: "Автоматические напоминания о занятиях, истекающих подписках и важных событиях."
  },
  {
    icon: Shield,
    title: "Безопасность",
    description: "Соответствие ФЗ-152. Шифрование данных, хранение в РФ, регулярное резервное копирование."
  }
];

const benefits = [
  "Сокращение времени на документооборот в 3-5 раз",
  "Единая база данных по всем детям организации",
  "Прозрачность работы психолого-педагогической службы",
  "Автоматические отчёты для проверяющих органов",
  "Интеграция с личными кабинетами родителей"
];

const pricing = [
  {
    title: "Ежемесячная",
    plan: "monthly" as const,
    period: "/ месяц",
    description: "Оплата помесячно"
  },
  {
    title: "Годовая",
    plan: "yearly" as const,
    period: "/ год",
    description: "Экономия 15%",
    badge: "Выгодно"
  }
];

const organizationsFaq = [
  {
    q: "Сколько стоит подписка для организации?",
    a: "Базовая стоимость — 2 500 ₽/мес или 25 500 ₽/год за всю организацию. До 31 декабря 2026 года действует скидка 50%: 1 250 ₽/мес или 12 750 ₽/год. Подписка распространяется на всех сотрудников, доступен бесплатный пробный период на 7 дней."
  },
  {
    q: "Можно ли установить universum. на серверы организации (on-premise)?",
    a: "Да. Мы разворачиваем платформу на инфраструктуре заказчика с интеграцией в ЕКИС, АИС и внутренние системы. Стоимость и сроки рассчитываем индивидуально."
  },
  {
    q: "Соответствует ли система ФЗ-152 и приказу ДОНМ №666?",
    a: "Да. Хранение в РФ, шифрование, RLS, регулярные бэкапы. Чек-листы и протоколы ППк построены по требованиям приказа ДОНМ №666 и методическим рекомендациям Минздрава."
  },
  {
    q: "Подходит ли система для детских садов и ППМС-центров?",
    a: "Да. Платформа адаптирована под школы, детские сады, ЦППМСП, ППМС-центры и инклюзивные образовательные организации с учётом возрастных особенностей и форм работы."
  }
];

export default function ForOrganizations() {
  const promoActive = isOrgPromoActive();
  useSeoMeta({
    title: "Автоматизация ППк для школ, ППМС-центров и ДОУ | universum.",
    description: "Платформа для психолого-педагогических служб: протоколы ППк по приказу ДОНМ №666, журнал занятий, KPI специалистов, аналитика. ФЗ-152, on-premise и облако. Скидка 50% до конца 2026 года — от 1 250 ₽/мес.",
    canonical: "/for-organizations",
    keywords: "ППк автоматизация, ЦППМСП, ППМС-центр, психолого-педагогический консилиум, протоколы ППк школа, журнал занятий школьного психолога, ФЗ-152 школа, ОВЗ автоматизация, приказ ДОНМ 666, on-premise образование",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Universum. — система автоматизации ППС",
        description: "Цифровая платформа для психолого-педагогических служб школ, детских садов и ППМС-центров.",
        brand: { "@type": "Brand", name: "Universum" },
        offers: [
          {
            "@type": "Offer",
            name: "Ежемесячная подписка",
            price: "1250",
            priceCurrency: "RUB",
            url: "https://unvrsm.ru/for-organizations#pricing",
            availability: "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            name: "Годовая подписка",
            price: "12750",
            priceCurrency: "RUB",
            url: "https://unvrsm.ru/for-organizations#pricing",
            availability: "https://schema.org/InStock"
          }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: organizationsFaq.map(({ q, a }) => ({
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
          { "@type": "ListItem", position: 2, name: "Для организаций", item: "https://unvrsm.ru/for-organizations" }
        ]
      }
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar currentPage="organizations" />

      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-8 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ChevronLeft className="h-4 w-4" />
            На главную
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-2xl bg-blue-500/20 flex items-center justify-center">
              <Building2 className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <Badge variant="secondary" className="mb-2">Для организаций</Badge>
              <h1 className="text-3xl md:text-4xl font-bold">
                Автоматизация ППС в образовательной организации
              </h1>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
            Школы, детские сады и ППМС-центры используют universum. для ведения протоколов ППк, 
            учёта занятий и управления психолого-педагогической службой.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/auth?mode=organization">
              <Button size="lg" className="gap-2">
                Начать бесплатно
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="#pricing">
              <Button size="lg" variant="outline">
                Стоимость
              </Button>
            </Link>
          </div>
          <img src={projectAsset(organizationImage)} alt="Образовательная организация: команда, единая система, отчёты, аналитика и безопасность" width="1360" height="768" className="mx-auto mt-6 w-full max-w-3xl h-auto" />
          <p className="mt-4 text-center text-muted-foreground">Единое пространство для команды: согласованная работа специалистов, отчёты и аналитика с разграничением доступа к информации.</p>
          <div className="mt-6 mx-auto max-w-sm"><CommercialOfferRequestForm /></div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8">Преимущества для организации</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Функции для организаций</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-2">
                    <feature.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-2 text-center">Стоимость подписки</h2>
          {promoActive && (
            <p className="text-center text-sm mb-8">
              <Badge className="bg-orange-600 hover:bg-orange-600">−50%</Badge>{" "}
              <span className="text-muted-foreground">
                скидка для организаций при оформлении подписки до {formatPromoDeadline()}
              </span>
            </p>
          )}
          <div className="grid md:grid-cols-2 gap-6">
            {pricing.map((plan) => (
              <Card key={plan.title} className={`relative ${plan.badge ? "border-blue-500 border-2" : ""}`}>
                {plan.badge && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600">
                    {plan.badge}
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle>{plan.title}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="pt-4">
                    <span className="text-4xl font-bold">
                      {getOrgPrice(plan.plan).toLocaleString("ru-RU")} ₽
                    </span>
                    <span className="text-muted-foreground">{plan.period}</span>
                    {promoActive && (
                      <div className="text-sm text-muted-foreground mt-1">
                        <span className="line-through">
                          {ORG_BASE_PRICES[plan.plan].toLocaleString("ru-RU")} ₽
                        </span>{" "}
                        без скидки
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <Link to="/auth?mode=organization">
                    <Button className="w-full" variant={plan.badge ? "default" : "outline"}>
                      Попробовать 7 дней бесплатно
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Подписка распространяется на всех сотрудников организации
            {promoActive && ` • скидка 50% действует до ${formatPromoDeadline()}`}
          </p>
        </div>
      </section>

      {/* On-premise */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <Card className="border-2 border-primary/20 overflow-hidden">
            <div className="md:flex">
              <div className="md:w-2/3 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Settings className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-xs">Индивидуальное решение</Badge>
                </div>
                <h2 className="text-2xl font-bold mb-3">Установка на серверы организации</h2>
                <p className="text-muted-foreground mb-6">
                  Разворачиваем систему universum. на вашей инфраструктуре — полный контроль данных, 
                  соответствие внутренним политикам безопасности и требованиям ФЗ-152.
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Весь функционал платформы без ограничений",
                    "Все обновления и новые функции на весь период лицензии",
                    "Данные хранятся только на серверах организации",
                    "Индивидуальная настройка и брендирование",
                    "Техническая поддержка и сопровождение",
                    "Интеграция с внутренними системами (ЕКИС, АИС и др.)"
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3">
                  <CommercialOfferRequestForm />
                </div>
              </div>
              <div className="md:w-1/3 bg-primary/5 p-8 flex flex-col items-center justify-center text-center">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <p className="font-semibold text-lg mb-2">Полный контроль</p>
                <p className="text-sm text-muted-foreground">
                  Ваши данные остаются внутри периметра организации. Никакой передачи на внешние серверы.
                </p>
              </div>
            </div>
          </Card>

          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 px-2">
            <Link to="/installation">
              <Button variant="outline" className="gap-2">
                <FileText className="h-4 w-4" />
                Документация для установки
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              Руководства по установке, системные требования и рекомендации по безопасности
            </p>
          </div>
        </div>
      </section>

      {/* FAQ for SEO */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Частые вопросы организаций</h2>
          <div className="space-y-4">
            {organizationsFaq.map((item) => (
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
      <section className="py-16 px-4 bg-blue-500/5">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-2xl font-bold mb-4">Остались вопросы?</h2>
          <p className="text-muted-foreground mb-6">
            Свяжитесь с нами для получения коммерческого предложения или демонстрации системы
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/auth?mode=organization">
              <Button size="lg">Зарегистрировать организацию</Button>
            </Link>
            <CommercialOfferRequestForm />
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
