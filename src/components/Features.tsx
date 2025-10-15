import { Brain, TrendingUp, Target, Zap, BookOpen, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "IA Personalizada",
    description: "Algoritmo que aprende seu estilo e foca nas suas dificuldades reais",
    color: "text-primary"
  },
  {
    icon: TrendingUp,
    title: "Análise de Desempenho",
    description: "Dashboards completos com métricas de evolução e pontos de melhoria",
    color: "text-secondary"
  },
  {
    icon: Target,
    title: "Plano de Estudos",
    description: "Rotina personalizada baseada no seu ritmo e tempo disponível",
    color: "text-accent"
  },
  {
    icon: Zap,
    title: "Respostas Instantâneas",
    description: "Explicações detalhadas geradas por IA em menos de 3 segundos",
    color: "text-primary"
  },
  {
    icon: BookOpen,
    title: "5.000+ Questões",
    description: "Banco atualizado com questões de todas as bancas e matérias",
    color: "text-secondary"
  },
  {
    icon: BarChart3,
    title: "Previsão de Aprovação",
    description: "IA calcula suas chances reais baseadas no seu desempenho",
    color: "text-success"
  }
];

export const Features = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Tecnologia que transforma
            <span className="text-primary"> sua preparação</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Recursos desenvolvidos por especialistas em concursos e engenheiros de IA
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="gradient-card p-6 md:p-8 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
