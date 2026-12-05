import Head from "next/head";
import { ArrowRight, Bot, Cloud, Code2, Landmark, ListChecks, Workflow } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { absoluteUrl } from "@/lib/site";

const path = "/technology-consulting";
const headline = "Technology Consulting & Digital Solutions";
const description =
  "Veteran-owned technology company providing AI automation, custom software development, cloud modernization, digital transformation, and strategic technology consulting.";
const email = "consulting@ekilibriumtechnologies.com";
const contactHref = `mailto:${email}?subject=${encodeURIComponent("Technology Consulting Inquiry")}`;

const capabilities = [
  {
    icon: Bot,
    title: "Artificial Intelligence & Automation",
    description: "AI agents, conversational AI, intelligent workflows, and business process automation.",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    description: "Custom software, SaaS platforms, API development, and enterprise integrations.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "AWS, Azure, cloud migration, infrastructure modernization, CI/CD, and operational reliability.",
  },
  {
    icon: Workflow,
    title: "Digital Transformation",
    description: "Legacy system modernization, process optimization, and technology adoption.",
  },
  {
    icon: ListChecks,
    title: "Product & Project Management",
    description: "Product strategy, technical program management, Agile delivery, roadmap development, and stakeholder alignment.",
  },
  {
    icon: Landmark,
    title: "Government Technology Solutions",
    description: "Technology consulting, software development, systems integration, and modernization services for public sector organizations.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: headline,
  url: absoluteUrl(path),
  description,
  serviceType: capabilities.map(({ title }) => title),
  provider: {
    "@type": "Organization",
    name: "Ekilibrium Technologies",
    url: absoluteUrl(),
  },
};

export default function TechnologyConsulting() {
  return (
    <>
      <SEO
        title="Technology Consulting & AI Solutions | Ekilibrium Technologies"
        description={description}
        url={path}
        hasTranslations={false}
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      </Head>
      <Header isConsultingPage />
      <main>
        <section className="border-b border-border bg-muted/30 py-16 sm:py-24 lg:py-28">
          <div className="container">
            <div className="max-w-4xl">
              <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
                {headline}
              </h1>
              <p className="mb-5 max-w-3xl text-lg font-medium leading-relaxed text-foreground sm:text-xl">
                Empowering businesses and government organizations through technology, innovation, and intelligent automation.
              </p>
              <p className="mb-8 max-w-3xl leading-relaxed text-muted-foreground">
                Ekilibrium Technologies is a veteran-owned technology company delivering strategic consulting, custom software development, artificial intelligence, and digital transformation solutions. We combine enterprise technology experience with hands-on product development and operational expertise to solve complex business challenges.
              </p>
              <Button asChild size="lg" className="h-auto min-h-11 max-w-full whitespace-normal py-3">
                <a href="#consulting-contact">
                  Discuss Your Technology Initiative <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="container">
            <h2 className="mb-8 text-3xl font-bold text-primary sm:text-4xl">Core Capabilities</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, description }) => (
                <li key={title} className="rounded-lg border border-border bg-card p-6 sm:p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-primary">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-border bg-muted/30 py-16 sm:py-20">
          <div className="container">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">Veteran-owned</p>
              <h2 className="mb-5 text-balance text-3xl font-bold text-primary sm:text-4xl">
                Technology Solutions for Government &amp; Public Sector
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Ekilibrium Technologies brings enterprise technology experience, operational expertise, and a practical approach to delivering scalable, reliable, and secure digital solutions for public sector organizations.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="container">
            <h2 className="mb-6 text-3xl font-bold text-primary sm:text-4xl">Technology Portfolio</h2>
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
              <h3 className="mb-3 text-2xl font-semibold text-primary">Street Rental</h3>
              <p className="mb-5 max-w-3xl leading-relaxed text-muted-foreground">
                Street Rental is an AI-native vertical SaaS platform designed to modernize vehicle rental operations through intelligent automation, connected vehicle technology, integrated payments, and end-to-end rental lifecycle management.
              </p>
              <Button asChild variant="outline">
                <a href="https://streetrental.app/">
                  Explore Street Rental <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="consulting-contact" className="scroll-mt-20 border-t border-border bg-muted/30 py-14 sm:py-20">
          <div className="container">
            <h2 className="mb-4 text-3xl font-bold text-primary sm:text-4xl">Discuss Your Technology Initiative</h2>
            <p className="mb-5 max-w-2xl leading-relaxed text-muted-foreground">
              Tell us what you want to build, modernize, or automate.
            </p>
            <a href={contactHref} className="break-words font-semibold text-primary underline underline-offset-4">
              {email}
            </a>
          </div>
        </section>
      </main>
      <Footer isConsultingPage />
    </>
  );
}
