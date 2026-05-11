
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Preciso de conhecimento prévio em elétrica?",
    a: "Não obrigatoriamente. Temos módulos que vão do zero absoluto até o nível de engenharia avançada aplicado à norma NBR 5410."
  },
  {
    q: "Como é feita a entrega dos materiais técnicos?",
    a: "O acesso é 100% online através de nossa plataforma. Você recebe guias em PDF de alta resolução e videoaulas detalhadas."
  },
  {
    q: "O curso oferece certificação válida?",
    a: "Sim, todos os nossos alunos recebem certificado de conclusão após finalizarem os módulos e testes técnicos."
  },
  {
    q: "O suporte é direto via WhatsApp?",
    a: "Exatamente! Temos um canal de suporte técnico VIP onde você pode tirar dúvidas sobre projetos reais com nossa equipe."
  }
];

export function SmartFAQ() {
  return (
    <div className="max-w-3xl mx-auto">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {faqs.map((faq, idx) => (
          <AccordionItem key={idx} value={`item-${idx}`} className="border-secondary/20 bg-card/40 rounded-lg px-4 overflow-hidden">
            <AccordionTrigger className="hover:text-primary font-headline text-lg py-6 decoration-primary">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-white/70 text-base pb-6 leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
