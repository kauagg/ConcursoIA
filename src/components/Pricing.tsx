import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Star } from "lucide-react";

const plans = [
  {
    name: "Grátis",
    price: "R$ 0",
    period: "/mês",
    description: "Teste a plataforma",
    features: [
      "5-10 questões por dia",
      "Explicações básicas da IA",
      "Dashboard simples",
      "Acesso limitado ao conteúdo"
    ],
    cta: "Começar Grátis",
    variant: "outline" as const,
    popular: false
  },
  {
    name: "Básico",
    price: "R$ 49",
    period: "/mês",
    description: "Para iniciantes",
    features: [
      "Questões ilimitadas",
      "IA personalizada completa",
      "Dashboard detalhado",
      "Análise de desempenho",
      "Plano de estudos adaptativo",
      "Suporte prioritário"
    ],
    cta: "Assinar Básico",
    variant: "secondary" as const,
    popular: false
  },
  {
    name: "Premium",
    price: "R$ 97",
    period: "/mês",
    description: "Mais popular",
    features: [
      "Tudo do Básico",
      "Simulados personalizados",
      "Previsão de aprovação",
      "Assistente IA 24/7",
      "Grupos de estudo exclusivos",
      "Materiais complementares",
      "Mentoria mensal"
    ],
    cta: "Assinar Premium",
    variant: "hero" as const,
    popular: true
  },
  {
    name: "Turbo",
    price: "R$ 197",
    period: "/mês",
    description: "Aprovação garantida",
    features: [
      "Tudo do Premium",
      "Garantia de aprovação*",
      "Aulas ao vivo semanais",
      "Coaching individual",
      "Suporte WhatsApp direto",
      "Acesso vitalício ao conteúdo",
      "Certificado de conclusão"
    ],
    cta: "Assinar Turbo",
    variant: "default" as const,
    popular: false
  }
];

export const Pricing = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Escolha o plano ideal
            <span className="text-primary"> para você</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Sem pegadinhas. Cancele quando quiser. Garantia de 7 dias.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative p-6 md:p-8 flex flex-col ${
                plan.popular 
                  ? 'gradient-card border-2 border-primary shadow-primary scale-105' 
                  : 'gradient-card border border-border/50'
              } hover:shadow-lg transition-all duration-300 animate-slide-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 gradient-primary rounded-full">
                  <div className="flex items-center gap-1 text-white text-sm font-medium">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Mais Popular</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.variant} 
                className="w-full"
                size="lg"
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          * Garantia válida mediante cumprimento de 90% das atividades propostas
        </p>
      </div>
    </section>
  );
};
