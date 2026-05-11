import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "O material substitui a faculdade?",
    a: "O foco da Jornada Elétrica é a prática de mercado. Entregamos o que você realmente usa no dia a dia de obras e projetos, removendo a burocracia acadêmica desnecessária."
  },
  {
    q: "Como recebo o acesso?",
    a: "Após clicar no botão e falar com nossa equipe, você recebe as instruções de acesso imediato aos arquivos e aulas na nossa plataforma."
  },
  {
    q: "Vou receber certificado?",
    a: "Sim, emitimos um certificado com o seu nome após a conclusão dos módulos técnicos do material."
  },
  {
    q: "Posso tirar dúvidas sobre meus projetos?",
    a: "Com certeza. Nossa equipe de suporte está disponível via WhatsApp para auxiliar você com as dúvidas sobre os materiais e sua aplicação."
  }
];

export function SmartFAQ() {
  return (
    <div className="max-w-3xl mx-auto">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {faqs.map((faq, idx) => (
          <AccordionItem key={idx} value={`item-${idx}`} className="border-secondary/20 bg-card/40 rounded-lg px-4 overflow-hidden">
            <AccordionTrigger className="hover:text-primary font-headline text-lg py-6 decoration-primary text-left">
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
