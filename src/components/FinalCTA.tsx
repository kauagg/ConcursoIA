import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export const FinalCTA = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center gradient-card border border-border/50 rounded-3xl p-12 md:p-16 shadow-lg animate-fade-in">
          {/* Icon */}
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Pronto para ser aprovado?
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Junte-se a milhares de candidatos que já transformaram sua preparação com nossa plataforma de IA.
            Comece <span className="text-primary font-semibold">gratuitamente</span> agora mesmo!
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="group">
              Criar Conta Grátis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              Falar com Especialista
            </Button>
          </div>

          {/* Trust badge */}
          <div className="mt-10 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              🔒 Seus dados estão seguros • 💳 Pagamento 100% seguro • ✅ Garantia de 7 dias
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
