"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MousePointerClick, Send, CheckCircle2 } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "1. Clique no botão",
    description: "Você será direcionado para o WhatsApp da nossa equipe técnica.",
    icon: MousePointerClick,
  },
  {
    id: 2,
    title: "2. Receba o material",
    description: "Nossa equipe envia todos os arquivos, aulas, aplicativos e bônus direto no seu whatsapp",
    icon: Send,
  },
  {
    id: 3,
    title: "3. Pague depois",
    description: "Você realiza o pagamento somente depois que o material for enviado e conferido.",
    icon: CheckCircle2,
  },
];

export function HowItWorks() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {steps.map((step) => (
        <Card key={step.id} className="bg-card/40 border-secondary/20 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 group-hover:bg-primary transition-colors" />
          <CardContent className="pt-8 pb-6 px-6 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-2">
              <step.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-headline font-bold text-white uppercase tracking-tighter">
              {step.title}
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              {step.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
