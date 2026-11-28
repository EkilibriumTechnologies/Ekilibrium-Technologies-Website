import { MessageSquare, Calendar, Users, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

export function AISectionEs() {
  const agents = [
    {
      icon: MessageSquare,
      title: "Asistente de Reservas",
      description: "Apoya con preguntas sobre disponibilidad, precios y políticas, y canaliza las consultas complejas al equipo.",
      capability: "Políticas y base de conocimiento",
    },
    {
      icon: Calendar,
      title: "Coordinador de Agenda",
      description: "Apoya la coordinación de recogidas y devoluciones, los recordatorios y las solicitudes de cambio.",
      capability: "Coordinación de tareas",
    },
    {
      icon: Users,
      title: "Especialista en Clientes",
      description: "Apoya el seguimiento después de la renta y las consultas comunes de servicio; escala los casos que requieren criterio del equipo.",
      capability: "Atención y seguimiento",
    },
    {
      icon: TrendingUp,
      title: "Analista de Operaciones",
      description: "Ayuda a revisar información de flota y operación para identificar asuntos que el equipo puede evaluar.",
      capability: "Apoyo para decisiones operativas",
    },
  ];

  return (
    <section id="ai-agents" className="py-16 sm:py-20 md:py-32 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4 md:mb-6">
            IA basada en tu operación de renta.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Ekilibrium desarrolla asistentes de IA que pueden trabajar con tus políticas, disponibilidad de flota, precios, reservas y flujos operativos, con acciones controladas y escalamiento a una persona cuando se requiere criterio del operador.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {agents.map((agent, index) => (
            <Card key={index} className="p-5 md:p-8 bg-card border-border hover:border-accent/50 transition-colors">
              <div className="flex items-start gap-3 md:gap-4 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <agent.icon className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground mb-2">{agent.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4 leading-relaxed break-words">{agent.description}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                    <span className="text-xs font-medium text-accent break-words">{agent.capability}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-5 md:p-8 rounded-lg border border-accent/30 bg-accent/5">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground mb-3 md:mb-4">Operaciones Aumentadas por IA</h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              La IA apoya al equipo con tareas repetitivas; las excepciones y decisiones que requieren criterio del operador se escalan a una persona.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
