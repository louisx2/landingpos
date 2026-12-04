import {
  ArrowRightLeft,
  BarChart3,
  CreditCard,
  FileText,
  Mail,
  MessageCircle,
  Package,
  Send,
  ShoppingCart,
  Store,
} from "lucide-react";

const COMPLEMENTARY_FEATURES = [
  {
    icon: CreditCard,
    title: "Crédito, financiamiento y préstamos",
    desc: "Crea planes de cuotas con interés y mora, lleva préstamos o motopréstamos, registra abonos parciales y controla tus cuentas por cobrar.",
    badge: "Cobranza",
  },
  {
    icon: BarChart3,
    title: "Reportes claros en tiempo real",
    desc: "Consulta ventas por día, sucursal, producto, método de pago, ganancias y comisiones por vendedor para decidir con datos reales.",
    badge: "Analítica",
  },
  {
    icon: Send,
    title: "Cotizaciones y envío por WhatsApp y correo",
    desc: "Guarda cotizaciones desde el carrito y conviértelas en venta en un clic. Envía facturas, recibos y planes de pago en PDF por WhatsApp o correo.",
    badge: "Envío digital",
    chips: [
      { label: "WhatsApp · Enlace PDF", icon: MessageCircle },
      { label: "Correo electrónico", icon: Mail },
    ],
  },
  {
    icon: FileText,
    title: "Clientes, NCF y cumplimiento e-CF",
    desc: "Directorio con RNC o cédula, formatos 606/607/608 y compatibilidad con NCF tradicional y Facturación Electrónica (e-CF) DGII.",
    badge: "Fiscal RD",
  },
];

export function FeaturesBento() {
  return (
    <section id="caracteristicas" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
            Todo en un solo sistema
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Todo lo que necesitas para operar y crecer
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Herramientas rápidas y ordenadas, diseñadas para la realidad comercial de República Dominicana.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Protagonista 1: POS rápido y ágil */}
          <div className="md:col-span-3 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Store className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  Múltiples carritos
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">
                POS rápido y ágil
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Busca por nombre, código o lector de barras. Atiende a varios clientes al mismo tiempo sin perder la venta actual.
              </p>
            </div>

            {/* Mini preview UI */}
            <div className="mt-6 rounded-xl border border-slate-200/80 bg-surface p-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[11px] font-semibold text-white">
                    <ShoppingCart className="h-3 w-3" />
                    Carrito #1 · Mostrador
                  </span>
                  <span className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-slate-600 border border-slate-200">
                    Carrito #2 · Espera
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-emerald-600">
                  Listo en 3s
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <span className="text-slate-600">3 artículos · Efectivo</span>
                <span className="font-mono font-bold text-foreground tabular-nums">
                  RD$ 3,480.00
                </span>
              </div>
            </div>
          </div>

          {/* Protagonista 2: Inventario por sucursal */}
          <div className="md:col-span-3 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Package className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  Tiempo real
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">
                Inventario por sucursal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Controla existencias exactas en cada tienda y almacén. Traslada mercancía entre sucursales con trazabilidad completa.
              </p>
            </div>

            {/* Mini preview UI */}
            <div className="mt-6 rounded-xl border border-slate-200/80 bg-surface p-3.5 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/70 text-xs">
                <span className="font-semibold text-foreground">Sucursal Naco</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-foreground tabular-nums">
                    24 uds
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Óptimo
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/70 text-xs">
                <span className="font-semibold text-foreground">Sucursal Santiago</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-foreground tabular-nums">
                    3 uds
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                    <ArrowRightLeft className="h-2.5 w-2.5" />
                    Reponer
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Tarjetas complementarias */}
          {COMPLEMENTARY_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="md:col-span-3 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-foreground">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feat.desc}
                  </p>
                </div>

                {feat.chips && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {feat.chips.map((chip) => {
                      const ChipIcon = chip.icon;
                      return (
                        <span
                          key={chip.label}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-surface px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          <ChipIcon className="h-3.5 w-3.5 text-primary" />
                          {chip.label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
