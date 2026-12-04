import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Minus,
  Zap,
} from "lucide-react";
import { APP_REGISTER_URL } from "@/lib/config";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function PricingSection() {
  return (
    <section id="precios" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
            Inversión clara en RD$
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Planes simples y transparentes
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Empieza probando el Plan Pro sin costo durante 14 días. Sin contratos amarrados ni letras pequeñas.
          </p>
        </div>

        {/* Highlighted 14-day Pro Trial Banner */}
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-gradient-to-r from-primary-soft/65 via-white to-accent-soft/60 px-6 py-4 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
              <Zap className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-foreground sm:text-base">
                Prueba el Plan Pro gratis por 14 días — sin tarjeta de crédito
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Evalúa todas las herramientas con tu negocio real y al terminar elige entre Básico, Pro o Empresarial.
              </p>
            </div>
          </div>
          <a
            href={APP_REGISTER_URL}
            className="btn-sheen group inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md active:translate-y-0 active:scale-[0.98] sm:text-sm"
          >
            Activar 14 días gratis
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* 3 Paid Plan Cards */}
        <div className="mx-auto mt-10 grid max-w-6xl items-stretch gap-8 lg:grid-cols-3">
          {/* Básico */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-slate-300 hover:shadow-md sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-foreground">Básico</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  Plan de entrada
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Deja el cuaderno: vende rápido y controla tu inventario diario.
              </p>

              <div className="mt-6 border-b border-slate-100 pb-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-bold tracking-tight text-foreground tabular-nums">
                    RD$ 1,490
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    /mes
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Tarifa mensual fija · Sin compromiso anual
                </p>
              </div>

              <ul className="mt-6 space-y-3.5 text-sm">
                {[
                  "1 Sucursal fija",
                  "1 Usuario",
                  "POS rápido, ventas rápidas e inventario",
                  "Clientes y reportes básicos de ventas",
                  "Recibos internos de venta",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
                <li className="flex items-center gap-3 text-slate-400">
                  <Minus className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Sin crédito, financiamiento ni cotizaciones</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <Minus className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Sin comprobantes fiscales (NCF / e-CF)</span>
                </li>
              </ul>
            </div>

            <a
              href={APP_REGISTER_URL}
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl border-2 border-primary bg-white px-4 py-3 text-sm font-semibold text-primary transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-primary-soft/50 active:translate-y-0 active:scale-[0.98]"
            >
              Empezar con Básico
            </a>
          </div>

          {/* Pro (Recomendado · 14 días gratis) */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-primary bg-white p-7 shadow-[0_24px_55px_-15px_rgba(2,132,199,0.24)] transition-[border-color,box-shadow] duration-200 hover:shadow-[0_28px_65px_-15px_rgba(2,132,199,0.3)] sm:p-8 lg:-my-3">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1 text-xs font-bold tracking-wider text-white shadow-sm">
              RECOMENDADO · 14 DÍAS GRATIS
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground">Pro</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Controla tu negocio completo: créditos, cotizaciones, ganancias y DGII.
              </p>

              <div className="mt-6 border-b border-slate-100 pb-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-bold tracking-tight text-foreground tabular-nums">
                    RD$ 2,300
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    /mes por sucursal
                  </span>
                </div>

                {/* Inline annual savings callout exclusive to Pro */}
                <div className="mt-3 inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-emerald-200/80 bg-emerald-50/75 px-2.5 py-1.5 text-xs">
                  <span className="font-semibold text-emerald-900">
                    Pago anual:{" "}
                    <span className="font-mono tabular-nums">RD$ 1,950/mes</span>
                  </span>
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    −15%
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 text-sm">
                <li className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    1 Sucursal{" "}
                    <span className="text-xs text-slate-500">
                      (agrega sucursales cuando crezcas)
                    </span>
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Hasta 10 Usuarios con roles y permisos</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Crédito, financiamiento, préstamos y cotizaciones</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Envío de facturas y recibos por WhatsApp y correo</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Reportes avanzados, ganancias y formatos 606/607/608</span>
                </li>
                <li className="flex items-start gap-3 font-semibold text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>
                    Cumple con NCF y Facturación Electrónica (e-CF) DGII
                  </span>
                </li>
              </ul>
            </div>

            <a
              href={APP_REGISTER_URL}
              className="btn-sheen group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-md shadow-accent/25 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg active:translate-y-0 active:scale-[0.98]"
            >
              Probar Pro 14 días gratis
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Empresarial */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-slate-300 hover:shadow-md sm:p-8">
            <div>
              <h3 className="text-xl font-bold text-foreground">Empresarial</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Para cadenas, financieras y operaciones a gran escala.
              </p>

              <div className="mt-6 border-b border-slate-100 pb-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-foreground">
                    A medida
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Tarifa personalizada según sucursales y operación
                </p>
              </div>

              <ul className="mt-6 space-y-3.5 text-sm">
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Sucursales ilimitadas</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Usuarios ilimitados</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Todos los módulos Pro y reportes consolidados</span>
                </li>
                <li className="flex items-start gap-3 font-semibold text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Cumple con Facturación Electrónica (e-CF) DGII</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>Acompañamiento en migración y soporte prioritario</span>
                </li>
              </ul>
            </div>

            <WhatsAppLink
              message="Hola, me interesa cotizar el plan Empresarial de SellAlleS"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md active:translate-y-0 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              Cotizar por WhatsApp
            </WhatsAppLink>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
          Precios expresados en pesos dominicanos (RD$). La certificación y habilitación de Facturación Electrónica (e-CF) ante la DGII se coordina de forma independiente según tu negocio; nuestro equipo te acompaña en todo el proceso.
        </p>
      </div>
    </section>
  );
}
