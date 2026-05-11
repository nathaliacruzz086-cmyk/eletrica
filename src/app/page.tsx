import Image from "next/image";
import { LeadWhatsApp } from "@/components/LeadWhatsApp";
import { AIPathPersonalizer } from "@/components/AIPathPersonalizer";
import { RoadmapNavigator } from "@/components/RoadmapNavigator";
import { SmartFAQ } from "@/components/SmartFAQ";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Shield, Zap, Tool, Award, ArrowRight } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-electrician") || PlaceHolderImages[0];
  const roadmapBg = PlaceHolderImages.find(img => img.id === "content-roadmap-bg") || PlaceHolderImages[1];

  if (!heroImage || !roadmapBg) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  }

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
              <Zap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-headline text-2xl font-bold tracking-tighter">
              VOLT<span className="text-primary text-glow-yellow">MASTER</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#roadmap" className="hover:text-primary transition-colors">Conteúdo</a>
            <a href="#diagnostico" className="hover:text-primary transition-colors">Diagnóstico AI</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
            <LeadWhatsApp variant="primary" />
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative z-10 text-center lg:text-left space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <span className="text-xs font-bold text-accent uppercase tracking-widest">Inscrições Abertas 2024</span>
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-headline font-bold leading-[1.1] tracking-tight">
                  Domine a Elétrica com a <span className="text-primary text-glow-yellow">NBR 5410</span> em Nível de Mestre.
                </h1>
                
                <p className="text-xl text-white/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Torne-se o eletricista mais requisitado da sua região com o treinamento técnico de elite VoltMaster. Do básico à alta potência.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <LeadWhatsApp message="Olá! Quero dominar a NBR 5410 com o VoltMaster." />
                  <a href="#roadmap" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                    Ver Plano de Ensino <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-secondary/10 max-w-md mx-auto lg:mx-0">
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-headline font-bold text-primary">5k+</div>
                    <div className="text-xs text-white/50">Alunos Ativos</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-headline font-bold text-primary">120+</div>
                    <div className="text-xs text-white/50">Módulos Técnicos</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-headline font-bold text-primary">4.9/5</div>
                    <div className="text-xs text-white/50">Avaliação</div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-secondary/30 blur-[100px] rounded-full group-hover:bg-primary/20 transition-all duration-700" />
                <div className="relative rounded-3xl border-2 border-secondary/30 overflow-hidden neon-glow-blue rotate-2 group-hover:rotate-0 transition-transform duration-500">
                  <Image 
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-card/90 border border-primary/30 backdrop-blur-sm flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center neon-glow-yellow">
                      <Award className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Certificado Oficial</p>
                      <p className="text-[10px] text-white/60">Válido em todo território nacional</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap Navigator Section */}
        <section id="roadmap" className="py-24 bg-card/30 relative">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl lg:text-5xl font-headline font-bold">
                Caminho da <span className="text-primary">Excelência Técnica</span>
              </h2>
              <p className="text-white/60">
                Uma jornada estruturada para você não apenas seguir regras, mas entender a física e as normas por trás de cada instalação.
              </p>
            </div>
            <RoadmapNavigator />
          </div>
        </section>

        {/* AI Diagnostic Section */}
        <section id="diagnostico" className="py-24 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-square bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl lg:text-5xl font-headline font-bold leading-tight">
                    Um Plano de Estudos <span className="text-primary">Exclusivo</span> para Você.
                  </h2>
                  <p className="text-lg text-white/70">
                    Nossa inteligência artificial analisa seu nível de experiência atual e sugere exatamente por onde começar para otimizar seu tempo.
                  </p>
                </div>
                
                <ul className="space-y-6">
                  {[
                    "Análise baseada na sua experiência real.",
                    "Sugestões diretas de capítulos da NBR 5410.",
                    "Foco nos seus principais desafios técnicos.",
                    "Totalmente gratuito para visitantes."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                        <Zap className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <AIPathPersonalizer />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-card/20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-headline font-bold mb-4">Dúvidas Frequentes</h2>
              <p className="text-white/60">Tudo o que você precisa saber antes de se tornar um VoltMaster.</p>
            </div>
            <SmartFAQ />
          </div>
        </section>

        {/* Bottom CTA / Banner */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="relative rounded-3xl bg-secondary p-12 lg:p-20 overflow-hidden neon-glow-blue border border-white/10 group">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <Image 
                  src={roadmapBg.imageUrl} 
                  alt="Pattern" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
              </div>
              <div className="relative z-10 text-center space-y-8 max-w-2xl mx-auto">
                <h2 className="text-4xl lg:text-6xl font-headline font-bold text-secondary-foreground leading-tight">
                  Pronto para <span className="bg-primary px-2 text-primary-foreground neon-glow-yellow">elevar o nível</span> do seu trabalho?
                </h2>
                <p className="text-secondary-foreground/80 text-xl font-medium">
                  Junte-se à elite da elétrica e pare de ter medo de orçamentos complexos ou normas técnicas.
                </p>
                <div className="pt-4">
                  <LeadWhatsApp variant="primary" message="Quero garantir minha vaga no VoltMaster hoje!" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-secondary/10 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold tracking-tighter">VOLTMASTER</span>
          </div>
          <p className="text-white/40 text-sm mb-8">
            © 2024 VoltMaster LP. Todos os direitos reservados. 
            Treinamento técnico especializado em NBR 5410.
          </p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-white/60 hover:text-primary transition-colors">Privacidade</a>
            <a href="#" className="text-white/60 hover:text-primary transition-colors">Termos</a>
            <a href="#" className="text-white/60 hover:text-primary transition-colors">Suporte</a>
          </div>
        </div>
      </footer>

      {/* Responsive Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 z-[100] md:hidden">
        <div className="bg-primary p-1 rounded-xl shadow-2xl neon-glow-yellow energy-pulse">
          <LeadWhatsApp variant="primary" />
        </div>
      </div>
    </div>
  );
}
