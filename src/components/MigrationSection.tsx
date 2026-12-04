import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Laptop,
  MessageCircle,
  NotebookPen,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";

const MIGRATION_SOURCES = [
  { label: "Otro POS de escritorio", icon: Laptop },
  { label: "Hojas de Excel / CSV", icon: FileSpreadsheet },
  { label: "Sistemas antiguos", icon: Database },
  { label: "Cuadernos y listas", icon: NotebookPen },
];

const MIGRATION_PROMISES = [
  {
    icon: FileSpreadsheet,
    title: "Traemos tu inventario y precios",
    desc: "Importamos tus productos, códigos de barras, costos, precios y existencias sin que tengas que volver a digitar todo desde cero.",
  },
  {
    icon: Users,
    title: "Conservamos tus clientes y balances",
    desc: "Pasamos tu directorio de clientes (RNC/cédula) y tus cuentas activas para que no pierdas el control ni un solo día.",
  },
  {
    icon: ShieldCheck,
    title: "Cero días con la puerta cerrada",
    desc: "Preparamos todo en paralelo contigo; cuando confirmas que tus datos cuadran, abres caja en SellAlleS y sigues vendiendo.",
  },
];

const MIGRATION_OUTCOMES = [
  {
    label: "Catálogo e inventario",
    detail: "Productos, códigos, costos y stock",
    status: "Importado",
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Clientes y saldos activos",
    detail: "Directorio con RNC/cédula y cuentas",
    status: "Verificado",
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Tu operación diaria",
    detail: "Transición en paralelo sin detener ventas",
    status: "Sin pausas",
    tone: "bg-primary-soft text-primary-deep",
  },
];

export function MigrationSection() {
  return (
    <section
      id="migracion"
      className="scroll-mt-24 border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft/70 px-3.5 py-1 text-xs font-semibold text-primary-deep">
              <RefreshCw className="h-3.5 w-3.5 text-primary" />
              Migración asistida · Sin estrés
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              ¿Vienes de otro sistema?{" "}
              <span className="text-primary">Te mudamos sin tanto lío.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              No importa si hoy facturas en un programa viejo de escritorio, en otro sistema o en hojas de Excel.{" "}
              <strong className="font-semibold text-foreground">
                No tienes que empezar de cero ni cerrar tu negocio:
              </strong>{" "}
              nuestro equipo te ayuda a traer tu información ordenada y lista para vender.
            </p>

            <div className="mt-7 space-y-4">
              {MIGRATION_PROMISES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppLink
                message="Hola, vengo de otro sistema y quiero ayuda para migrar mi negocio a SellAlleS"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md active:translate-y-0 active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:scale-110" />
                Coordinar mi migración por WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </WhatsAppLink>
              <span className="text-xs font-medium text-slate-500">
                Acompañamiento humano por nuestro equipo en RD
              </span>
            </div>
          </div>

          {/* Right visual migration bridge */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-lg rounded-2xl border border-slate-200/90 bg-surface p-5 shadow-[0_20px_50px_-20px_rgba(11,18,32,0.12)] sm:p-6">
              {/* Step 1: Origin */}
              <div className="rounded-xl border border-slate-200/90 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  1. Tu punto de partida actual
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {MIGRATION_SOURCES.map((src) => {
                    const Icon = src.icon;
                    return (
                      <div
                        key={src.label}
                        className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-surface px-3 py-2 text-xs font-semibold text-slate-700"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                        <span className="truncate">{src.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bridge connector */}
              <div className="my-3 flex items-center justify-center gap-2.5">
                <span className="h-px flex-1 bg-slate-200" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary-soft px-3.5 py-1.5 text-xs font-bold text-primary-deep shadow-2xs">
                  <ArrowDown className="h-3.5 w-3.5 text-primary" />
                  Limpieza, mapeo e importación asistida
                </span>
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              {/* Step 2: Ready in SellAlleS */}
              <div className="rounded-xl border border-primary/30 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    2. Listo en SellAlleS Cloud
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Sin empezar de cero
                  </span>
                </div>

                <div className="mt-3 divide-y divide-slate-100">
                  {MIGRATION_OUTCOMES.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground sm:text-sm">
                          {row.label}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {row.detail}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${row.tone}`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-center text-[11px] font-medium text-slate-500">
                Nos envías tus archivos o nos muestras tu sistema actual y nosotros nos encargamos del trabajo pesado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
