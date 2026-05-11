
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ShieldCheck, Ruler, Lightbulb } from "lucide-react";

const steps = [
  {
    title: "NBR 5410 Fundamentals",
    description: "A bíblia das instalações elétricas de baixa tensão. Aprenda os conceitos fundamentais.",
    icon: ShieldCheck,
    tag: "OBRIGATÓRIO",
    color: "text-secondary"
  },
  {
    title: "Grounding Techniques",
    description: "Sistemas de aterramento e proteção contra surtos (DPS). Segurança em primeiro lugar.",
    icon: Zap,
    tag: "AVANÇADO",
    color: "text-primary"
  },
  {
    title: "Circuit Dimensioning",
    description: "Cálculos precisos de seção de condutores e proteção térmica de acordo com a norma.",
    icon: Ruler,
    tag: "TÉCNICO",
    color: "text-accent"
  },
  {
    title: "Smart Lighting Design",
    description: "Integração de sistemas de iluminação LED e automação residencial moderna.",
    icon: Lightbulb,
    tag: "ESTÉTICO",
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
            <CardTitle className="font-headline text-xl leading-tight group-hover:text-primary transition-colors">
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
