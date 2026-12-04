import {
  Bike,
  Briefcase,
  Building2,
  Car,
  CheckCircle2,
  Hotel,
  Landmark,
  PawPrint,
  Pill,
  ShoppingBag,
  Smartphone,
  Sofa,
  Store,
  UtensilsCrossed,
  Wrench,
  X,
} from "lucide-react";

const ACTIVE_RUBROS = [
  { label: "Celulares y Electrónica", icon: Smartphone },
  { label: "Ferreterías", icon: Wrench },
  { label: "Repuestos", icon: Car },
  { label: "Colmados y Minimarkets", icon: Store },
  { label: "Tiendas Retail", icon: ShoppingBag },
  { label: "Farmacias", icon: Pill },
  { label: "Muebles y Electrodomésticos", icon: Sofa },
  { label: "Financieras", icon: Landmark },
  { label: "Motopréstamos", icon: Bike },
  { label: "Tiendas de Mascotas", icon: PawPrint },
  { label: "Servicios y Talleres", icon: Briefcase },
  { label: "Multi-sucursal", icon: Building2 },
];

const UPCOMING_RUBROS = [
  { label: "Restaurantes y Comida", icon: UtensilsCrossed },
  { label: "Hoteles", icon: Hotel },
];

const WITHOUT_PAIN_POINTS = [
  "Cuadres de caja a mano o en hojas de Excel que nunca coinciden.",
  "Pérdidas por mercancía sin control o traslados que no se registran entre locales.",
  "Cuentas por cobrar anotadas en cuadernos con cuotas y atrasos olvidados.",
  "Sistemas de escritorio amarrados a una sola PC que no puedes revisar desde tu celular.",
  "Estrés y errores manuales al preparar comprobantes NCF o e-CF para la DGII.",
];

const WITH_BENEFITS = [
  "Cierres de caja y reportes de ventas en tiempo real desde cualquier dispositivo.",
  "Inventario sincronizado por sucursal con alertas de stock bajo y traslados en un clic.",
  "Planes de crédito, financiamiento y préstamos con cuotas, abonos e historial claro en RD$.",
  "100% en la nube: opera en PC, tablet o celular sin instalaciones ni servidores locales.",
  "Cumple con recibos internos, NCF tradicionales y Facturación Electrónica (e-CF) DGII.",
];

export function RubrosAndComparison() {
  return (
    <>
      {/* Franja de rubros en RD */}
      <section className="border-y border-slate-200/80 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Diseñado para negocios reales en República Dominicana
          </p>
          <div className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {ACTIVE_RUBROS.map((rubro) => {
              const Icon = rubro.icon;
              return (
                <span
                  key={rubro.label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-surface px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-primary/40 hover:text-primary-deep sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {rubro.label}
                </span>
              );
            })}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {UPCOMING_RUBROS.map((rubro) => {
              const Icon = rubro.icon;
              return (
                <span
                  key={rubro.label}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-xs transition-colors hover:border-accent/50 sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-accent" />
                  {rubro.label}
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-hover">
                    Pronto
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloque comparativo: Sin SellAlleS vs. Con SellAlleS */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
              El cambio en tu operación diaria
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Deja atrás el desorden operativo
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Pasa de libretas, hojas sueltas y programas lentos a una plataforma clara hecha para crecer.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Sin SellAlleS */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
                    Método tradicional
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-foreground">
                    Sin SellAlleS
                  </h3>
                </div>
                <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                  Cuadernos, Excel y PC local
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {WITHOUT_PAIN_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-slate-600">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Con SellAlleS */}
            <div className="rounded-2xl border border-primary/35 bg-white p-6 shadow-[0_16px_40px_-15px_rgba(2,132,199,0.16)] sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Operación moderna
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-foreground">
                    Con SellAlleS
                  </h3>
                </div>
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
                  Todo centralizado en la nube
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {WITH_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-relaxed text-slate-700">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
