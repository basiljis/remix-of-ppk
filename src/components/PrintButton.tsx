import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton() {
  return <Button variant="outline" size="sm" className="print:hidden gap-2" onClick={() => window.print()}><Printer className="h-4 w-4" />Печать</Button>;
}