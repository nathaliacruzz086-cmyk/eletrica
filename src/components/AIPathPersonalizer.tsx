
"use client";

import { useState } from "react";
import { aiStudyPathPersonalizer, type AiStudyPathPersonalizerOutput } from "@/ai/flows/ai-study-path-personalizer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, CheckCircle2 } from "lucide-react";

export function AIPathPersonalizer() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiStudyPathPersonalizerOutput | null>(null);
  
  const [formData, setFormData] = useState({
    background: "",
    experienceYears: 0,
    learningGoals: "",
    currentChallenges: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await aiStudyPathPersonalizer({
        ...formData,
        certifications: [],
        knowledgeAreas: [],
      });
      setResult(output);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <Card className="border-secondary neon-glow-blue bg-card/80 backdrop-blur-md">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-primary h-6 w-6" />
            <CardTitle className="text-2xl font-headline text-secondary">Seu Plano Personalizado</CardTitle>
          </div>
          <CardDescription className="text-white/80 italic">
            {result.personalizedCurriculumPreview.introduction}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {result.personalizedCurriculumPreview.recommendedChapters.map((chapter, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-background/50 border border-secondary/30 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                <h4 className="font-headline text-primary text-lg mb-1">{chapter.title}</h4>
                <p className="text-sm text-white/70">{chapter.relevance}</p>
                {chapter.estimatedTime && (
                  <span className="inline-block mt-2 text-xs font-bold text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                    {chapter.estimatedTime}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-secondary/20">
            <h5 className="font-bold text-white mb-2">Próximos Passos:</h5>
            <p className="text-sm text-white/80 leading-relaxed">{result.personalizedCurriculumPreview.nextSteps}</p>
          </div>
          <Button onClick={() => setResult(null)} variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
            Gerar Novo Diagnóstico
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-secondary neon-glow-blue bg-card/90 overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="h-24 w-24 text-primary" />
      </div>
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-secondary">Diagnóstico AI</CardTitle>
        <CardDescription className="text-white/80">
          Crie seu roteiro de estudos técnico personalizado em segundos.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="background">Seu Background Profissional</Label>
              <Input 
                id="background" 
                placeholder="Ex: Eletricista Residencial, Estudante..."
                className="bg-background/50 border-secondary/50 focus:border-primary"
                value={formData.background}
                onChange={(e) => setFormData({...formData, background: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="years">Anos de Experiência</Label>
              <Input 
                id="years" 
                type="number" 
                className="bg-background/50 border-secondary/50 focus:border-primary"
                value={formData.experienceYears}
                onChange={(e) => setFormData({...formData, experienceYears: parseInt(e.target.value) || 0})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="goals">O que deseja dominar?</Label>
            <Input 
              id="goals" 
              placeholder="Ex: Norma NBR 5410, Projetos Fotovoltaicos..."
              className="bg-background/50 border-secondary/50 focus:border-primary"
              value={formData.learningGoals}
              onChange={(e) => setFormData({...formData, learningGoals: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="challenges">Dificuldade Atual (Opcional)</Label>
            <Textarea 
              id="challenges" 
              placeholder="Ex: Tenho dificuldade com cálculos de queda de tensão."
              className="bg-background/50 border-secondary/50 focus:border-primary min-h-[80px]"
              value={formData.currentChallenges}
              onChange={(e) => setFormData({...formData, currentChallenges: e.target.value})}
            />
          </div>
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 text-lg neon-glow-yellow"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ANALISANDO PERFIL...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                GERAR MEU PLANO AGORA
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
