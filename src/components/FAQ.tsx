import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona a IA personalizada?",
    answer: "Nossa IA analisa suas respostas, tempo de resolução e padrões de erro para criar um perfil único. Com base nisso, ela seleciona questões específicas para fortalecer seus pontos fracos e ajusta automaticamente seu plano de estudos."
  },
  {
    question: "Posso cancelar minha assinatura quando quiser?",
    answer: "Sim! Você pode cancelar a qualquer momento, sem multas ou taxas extras. Seu acesso permanece ativo até o final do período pago."
  },
  {
    question: "Quais bancas e concursos são cobertos?",
    answer: "Cobrimos todas as principais bancas (FCC, CESPE/CEBRASPE, FGV, VUNESP, etc) e temos questões para concursos federais, estaduais e municipais de todas as áreas: tribunais, polícias, receita federal, prefeituras e muito mais."
  },
  {
    question: "Como funciona a garantia de aprovação do plano Turbo?",
    answer: "Se você completar pelo menos 90% das atividades propostas no plano Turbo e não for aprovado em 12 meses, renovamos sua assinatura gratuitamente por mais 6 meses."
  },
  {
    question: "O plano grátis tem limite de tempo?",
    answer: "Não! O plano grátis não expira. Você pode usar as 5-10 questões diárias indefinidamente, sem prazo de validade."
  },
  {
    question: "Vocês oferecem reembolso?",
    answer: "Sim, oferecemos garantia de reembolso total em até 7 dias após a compra, sem necessidade de justificativa."
  },
  {
    question: "A plataforma funciona em celular?",
    answer: "Sim! Nossa plataforma é 100% responsiva e funciona perfeitamente em smartphones, tablets e computadores. Você pode estudar de qualquer lugar."
  },
  {
    question: "Como funciona o suporte via WhatsApp?",
    answer: "Assinantes dos planos Premium e Turbo têm acesso direto ao nosso time via WhatsApp para tirar dúvidas sobre questões, estratégias de estudo e funcionalidades da plataforma."
  }
];

export const FAQ = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Perguntas
            <span className="text-primary"> frequentes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tire suas dúvidas antes de começar
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="gradient-card border border-border/50 rounded-lg px-6 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <AccordionTrigger className="text-left hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
