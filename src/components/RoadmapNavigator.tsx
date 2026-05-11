"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ShieldCheck, Ruler, Lightbulb } from "lucide-react";

const steps = [
  {
    title: "Fundamentos Técnicos",
    description: "Entenda a física e as normas essenciais sem complicações acadêmicas.",
    icon: ShieldCheck,
    tag: "PASSO 1",
    color: "text-secondary"
  },
  {
    title: "NBR 5410 na Prática",
    description: "Aprenda a aplicar a norma em projetos reais e evite erros comuns.",
    icon: Ruler,
    tag: "NORMATIVA",
    color: "text-primary"
  },
  {
    title: "Dimensionamento Real",
    description: "Cálculos de carga e proteção explicados de forma visual e direta.",
    icon: Zap,
    tag: "AVANÇADO",
    color: "text-accent"
  },
  {
    title: "Automação e Projetos",
    description: "Do zero aos diagramas unifilares e introdução à automação moderna.",
    icon: Lightbulb,
    tag: "MERCADO",
    color: "text-white"
  }
];

export function RoadmapNavigator() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((step, idx) => (
        <Card key={idx} className="group bg-card/40 border-secondary/20 hover:border-primary transition-all duration-300 hover:-translate-y-2 cursor-pointer">
          <CardHeader className="pb-2">
            <div className={`p-3 rounded-full bg-background border border-secondary/10 w-fit mb-4 group-hover:neon-glow-blue transition-all`}>
              <step.icon className={`h-8 w-8 ${step.color} group-hover:energy-pulse`} />
            </div>
            <Badge variant="outline" className="mb-2 border-primary/50 text-primary text-[10px]">
              {step.tag}
            </Badge>
            <CardTitle className="font-headline text-xl leading-tight group-hover:text-primary transition-colors uppercase">
              {step.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-white/60 text-sm leading-relaxed">
              {step.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
