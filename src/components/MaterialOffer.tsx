"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Gift, Zap } from "lucide-react";
import { LeadWhatsApp } from "./LeadWhatsApp";

const mainContent = [
  "Aulas passo a passo com explicação simples e direta",
  "Projetos elétricos prontos para estudar, adaptar e aplicar",
  "Normas ABNT e NBR 5410 de forma prática",
  "Documentação técnica e projeto elétrico passo a passo",
  "Diagramas unifilares explicados com clareza",
  "Introdução ao CLP e conceitos essenciais",
  "Quadros de distribuição e seus componentes",
  "Disjuntores termomagnéticos e DR",
  "Aterramento e SPDA com esquemas completos",
  "Técnicas de fiação e representação dos condutores",
  "Dimensionamento elétrico na prática",
  "Conteúdo sobre inversores de tensão"
];

const bonusContent = [
  "Aplicativo de orçamento e dimensionamento",
  "Certificado com o nome do aluno",
  "Atendimento e direcionamento pelo WhatsApp com a equipe"
];

export function MaterialOffer() {
  return (
    <Card className="border-secondary/30 neon-glow-blue bg-card/95 overflow-hidden relative border-2">
      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
        <Zap className="h-64 w-64 text-primary" />
      </div>
      
      <CardHeader className="text-center md:text-left space-y-4 pt-8 md:pt-12 px-6 md:px-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit mx-auto md:mx-0">
          <Zap className="h-4 w-4 text-primary" />
          <span className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest">Acesso X1 - Receba Antes</span>
        </div>
        <CardTitle className="text-3xl md:text-5xl font-headline font-bold text-white leading-tight">
          Você recebe tudo isso antes de pagar
        </CardTitle>
        <CardDescription className="text-white/70 text-base md:text-lg max-w-2xl">
          Nossa equipe envia o material completo pelo WhatsApp. Depois que tudo for enviado e você conferir, você realiza o pagamento.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 md:px-10 pb-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Main Content Group */}
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-secondary flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[hsl(var(--success-green))]" /> Conteúdo Principal
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {mainContent.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 group">
                  <div className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--success-green)/0.15)] flex items-center justify-center border border-[hsl(var(--success-green)/0.3)]">
                    <CheckCircle2 className="h-3 w-3 text-[hsl(var(--success-green))]" />
                  </div>
                  <span className="text-sm md:text-base text-white/90 font-medium leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bonus Group */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-secondary/10 border border-secondary/20 relative overflow-hidden h-full">
              <div className="absolute -top-4 -right-4 opacity-10">
                <Gift className="h-24 w-24 text-accent" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-accent flex items-center gap-2 mb-6">
                <Gift className="h-5 w-5" /> Bônus Inclusos
              </h3>
              <div className="grid grid-cols-1 gap-5">
                {bonusContent.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 shrink-0 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30">
                      <Gift className="h-3 w-3 text-accent" />
                    </div>
                    <span className="text-sm md:text-base text-white font-bold leading-tight">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 pt-6 border-t border-secondary/20 text-center md:text-left">
                <p className="text-xs text-white/50 uppercase tracking-widest font-bold mb-4">Sem pagamento antecipado</p>
                <LeadWhatsApp 
                  label="RECEBER O MATERIAL AGORA" 
                  className="w-full text-lg py-7"
                  message="Olá! Quero receber o material técnico da Jornada Elétrica conforme anunciado: recebo primeiro e pago depois."
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
