"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Zap } from "lucide-react";
import { LeadWhatsApp } from "./LeadWhatsApp";

const benefits = [
  "Aulas passo a passo explicando os conteúdos de forma simples",
  "Projetos elétricos prontos para estudar, adaptar e aplicar",
  "Conteúdos sobre normas ABNT e NBR 5410",
  "Diagramas unifilares explicados de forma prática",
  "Documentação técnica e projeto elétrico passo a passo",
  "Introdução ao CLP e conceitos básicos essenciais",
  "Quadros de distribuição e seus componentes",
  "Disjuntores termomagnéticos e DR",
  "Aterramento / SPDA com esquemas completos",
  "Técnicas de fiação e representação gráfica dos condutores",
  "Dimensionamento elétrico de forma prática",
  "Conteúdo sobre inversores de tensão",
  "Aplicativo de orçamento e dimensionamento",
  "Certificado com o nome do aluno",
  "Acesso direcionado pelo WhatsApp com a equipe"
];

export function MaterialOffer() {
  return (
    <Card className="border-secondary/50 neon-glow-blue bg-card/90 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <Zap className="h-40 w-40 text-primary" />
      </div>
      
      <CardHeader className="text-center lg:text-left space-y-4 pt-10 px-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
          <Zap className="h-4 w-4 text-primary" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Oferta Completa</span>
        </div>
        <CardTitle className="text-3xl lg:text-4xl font-headline font-bold text-white">
          Tudo que você recebe no material
        </CardTitle>
        <CardDescription className="text-white/70 text-lg max-w-2xl">
          Um pacote completo para quem quer aprender elétrica e automação com mais clareza, prática e direção.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-3 group">
              <div className="mt-1 h-5 w-5 shrink-0 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/40 transition-colors">
                <CheckCircle2 className="h-3 w-3 text-primary" />
              </div>
              <span className="text-sm lg:text-base text-white/90 font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-secondary/20 flex flex-col items-center lg:items-start gap-6">
          <div className="space-y-2">
            <p className="text-sm text-white/50 uppercase tracking-widest font-bold">Início imediato após o contato</p>
            <LeadWhatsApp 
              label="QUERO RECEBER NO WHATSAPP" 
              className="w-full lg:w-auto py-8 px-12 text-xl"
              message="Olá! Quero receber o material completo da Jornada Elétrica."
            />
          </div>
          <p className="text-xs text-white/40 italic">
            * Acesso direto à nossa equipe técnica de suporte.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
