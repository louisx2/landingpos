import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Lock,
  Package,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { APP_REGISTER_URL } from "@/lib/config";
import { SellAlleSLogo } from "@/components/SellAlleSLogo";

const SIDEBAR_ITEMS = [
  { label: "Resumen", icon: LayoutDashboard, active: true },
  { label: "POS Rápido", icon: ShoppingCart, active: false },
  { label: "Cotizaciones", icon: FileText, active: false },
  { label: "Inventario", icon: Package, active: false },
  { label: "Crédito y Préstamos", icon: CreditCard, active: false },
  { label: "Comprobantes DGII", icon: FileCheck2, active: false },
  { label: "Reportes", icon: BarChart3, active: false },
];

const KPI_CARDS = [
  {
    label: "Ventas de hoy",
    value: "RD$ 48,750",
    meta: "+14.2% vs. ayer",
    tone: "text-emerald-600",
  },
  {
    label: "Facturas emitidas",
    value: "64",
    meta: "Recibos y e-CF DGII",
    tone: "text-primary",
  },
  {
    label: "Cartera de crédito",
    value: "RD$ 148,500",
    meta: "92% cuotas al día",
    tone: "text-slate-600",
  },
  {
    label: "Sucursales activas",
    value: "3 locales",
    meta: "Stock sincronizado",
    tone: "text-slate-600",
  },
];

const WEEKLY_SALES = [
  { day: "Lun", pct: 52 },
  { day: "Mar", pct: 64 },
  { day: "Mié", pct: 58 },
  { day: "Jue", pct: 76 },
  { day: "Vie", pct: 92 },
  { day: "Sáb", pct: 100 },
  { day: "Dom", pct: 82 },
];

const RECENT_ACTIVITY = [
  {
    title: "Funda MagSafe + Cargador 20W",
    meta: "e-NCF E320000000148 · Enviada por WhatsApp",
    amount: "RD$ 2,200.00",
    badge: "Aceptado DGII",
    badgeStyle: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Ferretería Central SRL",
    meta: "e-NCF E310000000089 · Transferencia",
    amount: "RD$ 14,850.00",
    badge: "Aceptado DGII",
    badgeStyle: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Cuota 4/6 · Carlos Peña",
    meta: "Financiamiento · Sucursal Santiago",
    amount: "RD$ 4,250.00",
    badge: "Abono al día",
    badgeStyle: "bg-primary-soft text-primary-deep",
  },
  {
    title: "Cotización #0194 → Factura",
    meta: "Muebles y Electrodomésticos · Enviada por correo",
    amount: "RD$ 26,400.00",
    badge: "Convertida",
    badgeStyle: "bg-slate-100 text-slate-700",
  },
];

export function HeroProductShowcase() {
  return (
    <div
      aria-label="Vista previa del panel de SellAlleS"
      className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(11,18,32,0.14)]"
    >
      {/* Browser chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/90 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <div className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
            <Lock className="h-3 w-3 text-emerald-600" />
            <span className="font-mono">app.sellalles.com</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700">
            <Building2 className="h-3.5 w-3.5 text-primary" />
            Sucursal Naco · Santo Domingo
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary-deep">
            Vista previa
          </span>
        </div>
      </div>

      {/* Main app layout (non-interactive visual preview) */}
      <div className="grid lg:grid-cols-12">
        {/* Static sidebar */}
        <aside
          aria-hidden="true"
          className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-slate-200/80 bg-white p-4"
        >
          <div>
            <div className="flex items-center gap-2 px-2 pb-4">
              <SellAlleSLogo className="h-7 w-7 shrink-0" />
              <span className="font-display text-sm font-bold text-foreground">
                SellAlleS Web
              </span>
            </div>

            <div className="space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                      item.active
                        ? "bg-primary-soft text-primary-deep"
                        : "text-slate-600"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        item.active ? "text-primary" : "text-slate-400"
                      }`}
                    />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-surface p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Cumple con e-CF · DGII
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Listo para emitir comprobantes electrónicos (Ley 32-23) al certificarte.
            </p>
          </div>
        </aside>

        {/* Main dashboard content */}
        <div className="lg:col-span-9 bg-surface/65 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div>
              <p className="font-display text-base font-bold text-foreground">
                Resumen operativo del día
              </p>
              <p className="text-xs text-slate-500">
                Consolidado de tus sucursales en tiempo real · Pesos Dominicanos (RD$)
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Caja abierta · Turno mañana
            </span>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {KPI_CARDS.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs"
              >
                <p className="text-[11px] font-medium text-slate-500">
                  {kpi.label}
                </p>
                <p className="mt-1 font-mono text-lg font-bold tracking-tight text-foreground tabular-nums sm:text-xl">
                  {kpi.value}
                </p>
                <p className={`mt-1 text-[11px] font-semibold ${kpi.tone}`}>
                  {kpi.meta}
                </p>
              </div>
            ))}
          </div>

          {/* Chart + Recent Activity */}
          <div className="mt-4 grid gap-4 md:grid-cols-12">
            {/* Weekly chart */}
            <div className="md:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-foreground">
                    Ventas de la semana
                  </p>
                  <p className="font-mono text-sm font-bold text-primary tabular-nums">
                    RD$ 309,400.00
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <TrendingUp className="h-3 w-3" />
                  +18%
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-5 grid h-36 grid-cols-7 items-end gap-2 pt-2"
              >
                {WEEKLY_SALES.map((bar) => (
                  <div
                    key={bar.day}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                  >
                    <div className="relative flex w-full flex-1 items-end justify-center">
                      <div
                        className={`w-full max-w-[26px] rounded-t-md ${
                          bar.day === "Sáb"
                            ? "bg-accent"
                            : "bg-gradient-to-t from-primary to-sky-400"
                        }`}
                        style={{ height: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] font-medium text-slate-500">
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="md:col-span-7 rounded-xl border border-slate-200/90 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold text-foreground">
                  Movimientos recientes en tiempo real
                </p>
                <span className="text-[11px] font-medium text-slate-500">
                  POS · WhatsApp · Crédito
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {RECENT_ACTIVITY.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {item.meta}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {item.amount}
                      </p>
                      <span
                        className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom registration bar */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 bg-white px-4 py-3.5 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="text-xs font-medium text-slate-600 sm:text-sm">
          ¿Quieres probar SellAlleS con tus propios productos, sucursales y caja?{" "}
          <span className="font-semibold text-foreground">
            Crea tu cuenta y disfruta el Plan Pro gratis por 14 días.
          </span>
        </p>
        <a
          href={APP_REGISTER_URL}
          className="btn-sheen group inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-sm active:translate-y-0 active:scale-[0.98]"
        >
          Probar Pro 14 días gratis
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}
