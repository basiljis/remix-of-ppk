import { useState } from "react";
import { reflectionTests } from "@/data/parentingDemo";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function ParentReflectionTests() {
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const current = reflectionTests.find(test => test.id === selected);
  return <section className="space-y-4 my-8"><h2 className="text-xl font-semibold">Опросники для самонаблюдения</h2><p className="text-sm text-muted-foreground">Эти короткие опросники помогают подумать о семейной поддержке. Это не диагностические методики; ответы не сохраняются.</p>
    {!current ? <div className="grid sm:grid-cols-3 gap-3">{reflectionTests.map(test => <div key={test.id} className="border rounded-lg p-4 space-y-3"><h3 className="font-medium">{test.title}</h3><p className="text-sm text-muted-foreground">4 вопроса</p><Button variant="outline" onClick={() => { setSelected(test.id); setAnswers({}); setFinished(false); }}>Начать</Button></div>)}</div> : <div className="space-y-5">
      <h3 className="font-semibold">{current.title}</h3>
      {!finished ? <>{current.questions.map((question, index) => <fieldset key={question} className="space-y-2"><legend className="mb-2">{index + 1}. {question}</legend><RadioGroup value={answers[index] || ""} onValueChange={value => setAnswers({ ...answers, [index]: value })} className="flex flex-wrap gap-5">{["Редко", "Иногда", "Часто"].map(option => <div key={option} className="flex gap-2 items-center"><RadioGroupItem id={`reflection-${index}-${option}`} value={option} /><Label htmlFor={`reflection-${index}-${option}`}>{option}</Label></div>)}</RadioGroup></fieldset>)}<Button disabled={Object.keys(answers).length !== current.questions.length} onClick={() => setFinished(true)}>Посмотреть итог</Button></> : <div role="status" className="space-y-3"><p>{current.suggestion}</p><ul className="list-disc pl-5">{current.questions.map((question, index) => <li key={question}>{question}: {answers[index]}</li>)}</ul></div>}
      <Button variant="ghost" onClick={() => { setSelected(null); setAnswers({}); setFinished(false); }}>К опросникам</Button>
    </div>}
  </section>;
}