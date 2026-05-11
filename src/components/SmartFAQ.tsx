import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Preciso pagar antes de receber?",
    a: "Não. Nossa equipe envia o material pelo WhatsApp primeiro. Você só realiza o pagamento depois que receber tudo e conferir o conteúdo."
  },
  {
    q: "Como recebo o material?",
    a: "Depois de clicar no botão, você será direcionado para o WhatsApp da equipe. Um especialista irá te atender e enviar todos os arquivos, aulas e bônus por lá."
  },
  {
    q: "O pagamento é feito quando?",
    a: "O pagamento é realizado somente após o envio completo do material pela nossa equipe técnica no seu WhatsApp."
  },
  {
    q: "O material substitui a faculdade?",
    a: "O foco da Jornada Elétrica é a prática de mercado. Entregamos o que você realmente usa no dia a dia de obras e projetos, removendo a burocracia acadêmica desnecessária."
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
