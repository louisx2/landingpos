import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroProductShowcase } from "@/components/HeroProductShowcase";
import { RubrosAndComparison } from "@/components/RubrosAndComparison";
import { FeaturesBento } from "@/components/FeaturesBento";
import { HowItWorks } from "@/components/HowItWorks";
import { MigrationSection } from "@/components/MigrationSection";
import { DgiiInteractiveSection } from "@/components/DgiiInteractiveSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { APP_REGISTER_URL } from "@/lib/config";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div
            aria-hidden="true"
            className="bg-grid-light pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="glow-hero pointer-events-none absolute left-1/2 top-0 h-96 w-[44rem] -translate-x-1/2"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft/70 px-3.5 py-1.5 text-xs font-semibold text-primary-deep">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                />
                Hecho para negocios en República Dominicana · Prueba el Plan Pro 14 días gratis
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                El punto de venta que{" "}
                <span className="text-primary">crece</span> con tu negocio.
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-xl">
                Vende más rápido, controla tu inventario por sucursal, gestiona créditos y cotizaciones, y cumple con la DGII desde la nube. Regístrate en minutos y prueba el Plan Pro gratis por 14 días.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href={APP_REGISTER_URL}
                  className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl active:translate-y-0 active:scale-[0.98] sm:w-auto"
                >
                  Probar Pro 14 días gratis
                  <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="#precios"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 shadow-xs transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm active:translate-y-0 active:scale-[0.98] sm:w-auto"
                >
                  Ver precios
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  14 días gratis del Plan Pro
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Sin tarjeta de crédito
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Planes desde RD$ 1,490/mes
                </span>
              </div>
            </div>

            <div className="mt-12 sm:mt-16">
              <HeroProductShowcase />
            </div>
          </div>
        </section>

        <RubrosAndComparison />
        <FeaturesBento />
        <HowItWorks />
        <MigrationSection />
        <DgiiInteractiveSection />
        <PricingSection />
        <FaqAccordion />
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
