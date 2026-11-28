import { Target, Code, Headphones } from "lucide-react";

export function WhyEkilibriumSectionEs() {
  const reasons = [
    {
      icon: Target,
      title: "Experiencia operativa",
      description: "Nuestra tecnología se nutre de la experiencia práctica en operaciones reales de renta de vehículos.",
    },
    {
      icon: Code,
      title: "Integración primero",
      description: "Integramos y ampliamos los sistemas existentes cuando funcionan, en vez de reemplazarlos sin necesidad.",
    },
    {
      icon: Headphones,
      title: "Desarrollo a la medida",
      description: "Cuando las plataformas existentes no responden al modelo operativo, desarrollamos software para ese flujo de trabajo.",
    },
  ];

  return (
    <section id="why-ekilibrium" className="py-20 md:py-32 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Operamos. Integramos. Construimos.
          </h2>
          <p className="text-lg text-muted-foreground">
            Nuestra tecnología nace de la experiencia real en operaciones de renta: integramos los sistemas que funcionan y desarrollamos software a la medida cuando hace falta. Street Rental es nuestro producto SaaS para operadores independientes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <reason.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
