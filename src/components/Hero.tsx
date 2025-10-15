import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative gradient-hero py-20 md:py-32 overflow-hidden">
      {/* Floating elements decoration */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">IA que aprende com você</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Concurso Público
            <br />
            Aprovação Garantida
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Questões personalizadas por IA, análise de desempenho em tempo real e plano de estudos adaptado ao seu perfil. 
            Aumente suas chances de aprovação em <span className="text-primary font-semibold">até 3x</span>.
          </p>

          {/* Key benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {[
              "5.000+ questões atualizadas",
              "IA personalizada",
              "Aprovação em 6 meses"
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="group">
              Comece Grátis Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              Ver Demonstração
            </Button>
          </div>

          {/* Social proof */}
          <p className="text-sm text-muted-foreground mt-8">
            Mais de <span className="text-primary font-semibold">12.847 candidatos</span> já aprovados
          </p>
        </div>
      </div>
    </section>
  );
};
