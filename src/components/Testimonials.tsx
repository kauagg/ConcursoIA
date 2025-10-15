import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ana Carolina Silva",
    role: "Aprovada em TRF 3ª Região",
    content: "Estudei 6 meses com a plataforma e consegui minha aprovação! A IA realmente identificou minhas fraquezas e focou exatamente onde eu precisava melhorar.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana"
  },
  {
    name: "Carlos Eduardo Santos",
    role: "Aprovado na Receita Federal",
    content: "O diferencial foi o plano de estudos personalizado. A IA ajustava minha rotina conforme meu desempenho. Economizei meses de preparação!",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos"
  },
  {
    name: "Mariana Oliveira",
    role: "Aprovada no TJ-SP",
    content: "As explicações geradas pela IA são melhores que muitos cursos caros que já fiz. Você entende de verdade o conteúdo, não apenas decora.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana"
  },
  {
    name: "Rafael Mendes",
    role: "Aprovado na Polícia Federal",
    content: "A previsão de aprovação me motivou muito! Ver o percentual subindo conforme eu estudava foi crucial para manter o foco até o fim.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rafael"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Histórias de
            <span className="text-primary"> sucesso reais</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Veja o que nossos aprovados têm a dizer
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="gradient-card p-6 md:p-8 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full border-2 border-primary/20"
                />
                <div className="flex-grow">
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                </div>
                <Quote className="w-8 h-8 text-primary/20" />
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
