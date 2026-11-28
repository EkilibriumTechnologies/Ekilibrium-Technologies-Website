import { Calendar, CreditCard, MapPin, Shield, Clock, Smartphone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function StreetRentalSectionEs() {
  const features = [
    {
      icon: Calendar,
      title: "Reservas, disponibilidad y precios",
      description: "Conecta las reservas con la disponibilidad de la flota y los precios.",
    },
    {
      icon: CreditCard,
      title: "Pagos y depósitos",
      description: "Organiza los pagos y depósitos de seguridad dentro del proceso de renta.",
    },
    {
      icon: MapPin,
      title: "Renta tradicional o sin contacto",
      description: "Apoya procesos tradicionales, sin contacto y de autoservicio Scan & Go.",
    },
    {
      icon: Shield,
      title: "Check-in digital",
      description: "Incluye el check-in digital como parte del recorrido de renta.",
    },
    {
      icon: Clock,
      title: "Comunicación con clientes",
      description: "Coordina mensajes y actualizaciones durante el proceso de renta.",
    },
    {
      icon: Smartphone,
      title: "Acceso a vehículos",
      description: "Conecta opciones de acceso remoto y de autoservicio según la operación.",
    },
  ];

  return (
    <section id="street-rental" className="py-16 sm:py-20 md:py-32 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <span className="text-xs sm:text-sm font-medium text-accent">Construido por Ekilibrium</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
              Street Rental
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Un sistema operativo de renta diseñado desde el inicio con IA, creado para empresas independientes de renta de vehículos. Conecta reservas, disponibilidad de flota, precios, pagos, depósitos de seguridad, check-in digital, comunicación con clientes y acceso a vehículos.
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Permite organizar operaciones tradicionales, sin contacto y de autoservicio Scan & Go, según el modelo de cada operador.
            </p>
            <Button
              size="lg"
              asChild
              className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto"
            >
              <Link href="#contact">
                Explorar Street Rental
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          <div>
            <Card className="p-5 md:p-6 bg-card border-border">
              <div className="space-y-5 md:space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-3 md:gap-4">
                    <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <feature.icon className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground break-words">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
