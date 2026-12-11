import { useState } from "react";
import { Link } from "react-router-dom";
import { parentingQuestions, calculateParentingDemo } from "@/data/parentingDemo";
import { PublicNavbar } from "@/components/PublicNavbar";
import LandingFooter from "@/components/LandingFooter";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ParentReflectionTests } from "@/components/ParentReflectionTests";
import { Share2 } from "lucide-react";

export default function ParentTestDemo() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState("");
  useSeoMeta({ title: "Стиль моего родительства — пример теста | universum.", description: "Пройдите пример родительского опросника из universum. без регистрации и сохранения ответов. Результатом можно поделиться по своему желанию.", canonical: "/parent-test" });
  const result = finished ? calculateParentingDemo(parentingQuestions.map((_, index) => answers[index])) : null;
  async function share() {
    if (!result) return;
    const text = `Стиль моего родительства — пример universum.\nЭмоциональная теплота: ${result.warmth.toFixed(1)} / 5\nГибкость границ: ${result.control.toFixed(1)} / 5\nВовлечённость: ${result.involvement.toFixed(1)} / 5\nОзнакомительный опросник, не диагноз. https://unvrsm.ru/parent-test`;
    try { if (navigator.share) await navigator.share({ title: "Мой результат в universum.", text }); else { await navigator.clipboard.writeText(text); setMessage("Результат скопирован"); } }
    catch (error) { if (error instanceof Error && error.name !== "AbortError") setMessage("Не удалось поделиться. Попробуйте ещё раз."); }
  }
  return <div className="min-h-screen flex flex-col bg-background"><PublicNavbar currentPage="parents" />
    <main className="flex-1 container mx-auto max-w-3xl pt-32 pb-16 px-4 space-y-6"><h1 className="text-3xl font-bold">Стиль моего родительства</h1><p className="text-muted-foreground">Пример опросника из личного кабинета. Имена и данные ребёнка не нужны. Ответы остаются только на этой странице и исчезнут после её обновления.</p><p className="text-sm text-muted-foreground">Результат помогает обсудить семейное взаимодействие, но не является диагнозом или оценкой качества родительства. У опросника нет универсальной «правильной» оценки.</p>
      {!result ? <form className="space-y-6" onSubmit={event => { event.preventDefault(); if (Object.keys(answers).length === parentingQuestions.length) setFinished(true); }}>
        {parentingQuestions.map((question, index) => <fieldset key={question} className="border-b pb-5"><legend className="font-medium mb-3">{index + 1}. {question}</legend><RadioGroup value={String(answers[index] || "")} onValueChange={value => setAnswers({ ...answers, [index]: Number(value) })} className="flex flex-wrap gap-x-5 gap-y-3">{["Почти никогда", "Редко", "Иногда", "Часто", "Почти всегда"].map((option, value) => <div key={option} className="flex items-center gap-2"><RadioGroupItem id={`demo-${index}-${value}`} value={String(value + 1)} /><Label htmlFor={`demo-${index}-${value}`}>{option}</Label></div>)}</RadioGroup></fieldset>)}
        <p className="text-sm text-muted-foreground">Ответов: {Object.keys(answers).length} из 12</p><Button type="submit" disabled={Object.keys(answers).length !== 12}>Посмотреть результат</Button>
      </form> : <section className="space-y-4" aria-label="Результат опросника"><h2 className="text-2xl font-semibold">Ваши ответы по трём шкалам</h2>{[["Эмоциональная теплота", result.warmth], ["Гибкость границ", result.control], ["Вовлечённость", result.involvement]].map(([label, value]) => <p key={label}>{label}: <strong>{Number(value).toFixed(1)} / 5</strong></p>)}<p>Обратите внимание, какие ответы вы хотели бы обсудить с психологом. Числа описывают ответы в этом опроснике, а не особенности или диагноз ребёнка.</p><div className="flex flex-wrap gap-3"><Button onClick={share}><Share2 className="mr-2 h-4 w-4" />Поделиться результатом</Button><Button variant="outline" onClick={() => { setAnswers({}); setFinished(false); setMessage(""); }}>Пройти заново</Button></div>{message && <p role="status">{message}</p>}</section>}
      <Button asChild variant="link"><Link to="/parent-auth?tab=signup">Открыть личный кабинет родителя</Link></Button><ParentReflectionTests />
    </main><LandingFooter /></div>;
}