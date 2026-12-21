import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { isFreeYearPromoActive } from "@/lib/promo";

export function FreeYearDialog() {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation("pages");
  useEffect(() => {
    if (!isFreeYearPromoActive()) return;
    const timer = window.setTimeout(() => setOpen(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);
  return <Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-w-md max-h-[85vh] overflow-y-auto rounded-2xl"><DialogHeader><DialogTitle>{t("homePage.freeYear.title")}</DialogTitle><DialogDescription>{t("homePage.freeYear.text")}</DialogDescription></DialogHeader><div className="flex flex-col gap-3"><Button asChild><Link to="/register?mode=private">Зарегистрироваться как педагог</Link></Button><Button asChild variant="outline"><Link to="/blog/besplatnyj-god-dlya-pedagogov-vne-organizacii">{t("homePage.freeYear.cta")}</Link></Button><Button variant="ghost" onClick={() => setOpen(false)}>Не сейчас</Button></div></DialogContent></Dialog>;
}