import Image from "next/image";
import { LeadWhatsApp } from "@/components/LeadWhatsApp";
import { MaterialOffer } from "@/components/MaterialOffer";
import { RoadmapNavigator } from "@/components/RoadmapNavigator";
import { SmartFAQ } from "@/components/SmartFAQ";
import { HowItWorks } from "@/components/HowItWorks";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Zap, Award, ShieldCheck } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-electrician") || PlaceHolderImages[0];
  const roadmapBg = PlaceHolderImages.find(img => img.id === "content-roadmap-bg") || PlaceHolderImages[1];

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background Decorative Rays */}
      <div className="absolute top-0 left-0 w-full h-screen overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[120%] bg-secondary/20 blur-[120px] rotate-12" />
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[80%] bg-primary/10 blur-[100px] -rotate-12" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-secondary/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg neon-glow-yellow">
              <Zap className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
            </div>
            <span className="font-headline text-lg md:text-2xl font-bold tracking-tighter uppercase">
              JORNADA <span className="text-primary text-glow-yellow">ELÉTRICA</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#como-funciona" className="hover:text-primary transition-colors">Como funciona</a>
            <a href="#conteudo" className="hover:text-primary transition-colors">Conteúdo</a>
            <a href="#oferta" className="hover:text-primary transition-colors">Garantia Técnica</a>
            <LeadWhatsApp label="FALAR COM A EQUIPE" className="h-10 px-6 text-sm py-0" />
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 md:py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative z-10 text-center lg:text-left space-y-6 md:space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mx-auto lg:mx-0">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  <span className="text-[10px] md:text-xs font-bold text-accent uppercase tracking-widest">Receba Primeiro, Pague Depois</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold leading-tight md:leading-[1.1] tracking-tight">
                  Domine a <span className="text-primary text-glow-yellow">elétrica</span> sem depender de faculdade
                </h1>
                
                <p className="text-lg md:text-xl text-white/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Receba projetos, aulas passo a passo, certificado e materiais práticos. Nossa equipe envia tudo pelo WhatsApp e você só paga depois que receber o material.
                </p>

                <div className="flex flex-col items-center lg:items-start gap-4 justify-center">
                  <LeadWhatsApp 
                    label="QUERO RECEBER O MATERIAL" 
                    message="Olá! Quero receber o material da Jornada Elétrica primeiro e conferir o conteúdo conforme a oferta."
                    className="w-full md:w-auto energy-pulse"
                  />
                  <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Pagamento somente após o envio do material.</p>
                </div>

                <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-secondary/10 max-w-md mx-auto lg:mx-0">
                  <div className="text-center lg:text-left">
                    <div className="text-xl md:text-2xl font-headline font-bold text-primary italic">X1</div>
                    <div className="text-[10px] md:text-xs text-white/50">Direto no Whats</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-xl md:text-2xl font-headline font-bold text-primary">Recebe</div>
                    <div className="text-[10px] md:text-xs text-white/50">Primeiro</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-xl md:text-2xl font-headline font-bold text-primary">Paga</div>
                    <div className="text-[10px] md:text-xs text-white/50">Depois</div>
                  </div>
                </div>
              </div>

              <div className="relative group mt-8 lg:mt-0">
                <div className="absolute inset-0 bg-secondary/30 blur-[100px] rounded-full group-hover:bg-primary/20 transition-all duration-700" />
                <div className="relative rounded-2xl md:rounded-3xl border-2 border-secondary/30 overflow-hidden neon-glow-blue md:rotate-2 group-hover:rotate-0 transition-transform duration-500">
                  <Image 
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 p-3 md:p-4 rounded-xl bg-card/90 border border-primary/30 backdrop-blur-sm flex items-center gap-3 md:gap-4">
                    <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-primary flex items-center justify-center neon-glow-yellow shrink-0">
                      <Award className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-bold text-white uppercase leading-none mb-1">Satisfação Técnica</p>
                      <p className="text-[10px] text-white/60">Conferência antes da cobrança</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section id="como-funciona" className="py-20 md:py-24 bg-card/10">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">Como funciona?</h2>
              <p className="text-white/60">Transparência total: você recebe o conteúdo completo antes de qualquer transação.</p>
            </div>
            <HowItWorks />
          </div>
        </section>

        {/* Roadmap Navigator Section */}
        <section id="conteudo" className="py-20 md:py-24 bg-card/30 relative">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline font-bold">
                Caminho da <span className="text-primary">Excelência Técnica</span>
              </h2>
              <p className="text-sm md:text-base text-white/60">
                Uma jornada estruturada enviada diretamente no seu WhatsApp para consulta imediata.
              </p>
            </div>
            <RoadmapNavigator />
          </div>
        </section>

        {/* Material Offer Section */}
        <section id="oferta" className="py-20 md:py-24 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-square bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10">
            <MaterialOffer />
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 md:py-24 bg-card/20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">Dúvidas Frequentes</h2>
              <p className="text-white/60">Segurança, recebimento e pagamento.</p>
            </div>
            <SmartFAQ />
          </div>
        </section>

        {/* Bottom CTA / Banner */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="relative rounded-2xl md:rounded-3xl bg-secondary p-8 md:p-20 overflow-hidden neon-glow-blue border border-white/10 group">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <Image 
                  src={roadmapBg.imageUrl} 
                  alt="Pattern" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
              </div>
              <div className="relative z-10 text-center space-y-6 md:space-y-8 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-6xl font-headline font-bold text-secondary-foreground leading-tight">
                  Receba <span className="bg-primary px-2 text-primary-foreground neon-glow-yellow">agora mesmo</span> e pague depois
                </h2>
                <p className="text-secondary-foreground/80 text-lg md:text-xl font-medium">
                  Chame nossa equipe, confira o material e comece seus estudos hoje sem pagamento antecipado.
                </p>
                <div className="pt-4">
                  <LeadWhatsApp label="RECEBER PRIMEIRO E PAGAR DEPOIS" className="w-full md:w-auto" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-secondary/10 bg-background mb-20 md:mb-0">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold tracking-tighter uppercase">JORNADA ELÉTRICA</span>
          </div>
          <p className="text-white/40 text-sm mb-8">
            © 2024 Jornada Elétrica. Todos os direitos reservados. 
            Envio técnico via WhatsApp. Pagamento pós-entrega do conteúdo.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm">
            <a href="#" className="text-white/60 hover:text-primary transition-colors">Privacidade</a>
            <a href="#" className="text-white/60 hover:text-primary transition-colors">Termos</a>
            <a href="#" className="text-white/60 hover:text-primary transition-colors">Suporte</a>
          </div>
        </div>
      </footer>

      {/* Responsive Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 z-[100] md:hidden">
        <div className="bg-[hsl(var(--success-green))] p-1 rounded-xl shadow-2xl neon-glow-green energy-pulse">
          <LeadWhatsApp label="RECEBER NO WHATSAPP" className="w-full text-base py-5" />
        </div>
      </div>
    </div>
  );
}
