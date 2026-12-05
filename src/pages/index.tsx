import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { RentalOperationsSection } from "@/components/home/RentalOperationsSection";
import { RentalJourneySection } from "@/components/home/RentalJourneySection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { StreetRentalSection } from "@/components/home/StreetRentalSection";
import { AISection } from "@/components/home/AISection";
import { AutomationSection } from "@/components/home/AutomationSection";
import { IntegrationsSection } from "@/components/home/IntegrationsSection";
import { CaseStudySection } from "@/components/home/CaseStudySection";
import { WhyEkilibriumSection } from "@/components/home/WhyEkilibriumSection";
import { AboutSection } from "@/components/home/AboutSection";
import { LeadFormSection } from "@/components/home/LeadFormSection";
import { FAQSection } from "@/components/home/FAQSection";

export default function Home() {
  return (
    <>
      <SEO
        title="Ekilibrium Technologies | Rental Technology & Automation"
        description="Software, automation, AI and integrations for independent vehicle rental businesses. Specializing in car, Jeep, exotic, van, golf cart, and ATV rentals."
        url="/"
        locale="en"
      />
      <style jsx global>{`
        section[id] {
          scroll-margin-top: 80px;
        }
      `}</style>
      <Header />
      <main>
        <HeroSection />
        <RentalOperationsSection />
        <RentalJourneySection />
        <SolutionsSection />
        <StreetRentalSection />
        <AISection />
        <AutomationSection />
        <IntegrationsSection />
        <CaseStudySection />
        <WhyEkilibriumSection />
        <AboutSection />
        <LeadFormSection />
        <FAQSection />
        <section className="border-t border-border py-12 sm:py-16">
          <div className="container flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="mb-3 text-2xl font-bold text-primary sm:text-3xl">Beyond Rental Technology</h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Ekilibrium Technologies also provides strategic technology consulting, AI-powered solutions, custom software development, and digital transformation services for commercial and public sector organizations.
              </p>
            </div>
            <Button asChild size="lg" className="h-auto min-h-11 max-w-full whitespace-normal py-3">
              <Link href="/technology-consulting">
                Explore Technology Consulting <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
