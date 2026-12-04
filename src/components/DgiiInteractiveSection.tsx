"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  MessageCircle,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";

type ReceiptMode = "interno" | "ecf";

function ReceiptQrSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-24 w-24 rounded border border-slate-200 bg-white p-1 text-slate-900"
      role="img"
      aria-label="Código QR del comprobante electrónico DGII"
    >
      <rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="9" y="9" width="6" height="6" fill="currentColor" />
      <rect x="44" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="49" y="9" width="6" height="6" fill="currentColor" />
      <rect x="4" y="44" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="9" y="49" width="6" height="6" fill="currentColor" />
      <rect x="26" y="6" width="4" height="4" fill="currentColor" />
      <rect x="34" y="6" width="4" height="4" fill="currentColor" />
      <rect x="26" y="14" width="8" height="4" fill="currentColor" />
      <rect x="6" y="26" width="4" height="8" fill="currentColor" />
      <rect x="14" y="26" width="4" height="4" fill="currentColor" />
      <rect x="24" y="24" width="8" height="8" fill="currentColor" />
      <rect x="36" y="24" width="4" height="4" fill="currentColor" />
      <rect x="46" y="26" width="6" height="4" fill="currentColor" />
      <rect x="56" y="26" width="4" height="8" fill="currentColor" />
      <rect x="26" y="36" width="4" height="8" fill="currentColor" />
      <rect x="34" y="34" width="8" height="4" fill="currentColor" />
      <rect x="46" y="36" width="4" height="4" fill="currentColor" />
      <rect x="34" y="44" width="6" height="6" fill="currentColor" />
      <rect x="44" y="44" width="4" height="8" fill="currentColor" />
      <rect x="52" y="46" width="8" height="4" fill="currentColor" />
      <rect x="26" y="52" width="4" height="8" fill="currentColor" />
      <rect x="36" y="54" width="6" height="6" fill="currentColor" />
      <rect x="50" y="54" width="10" height="6" fill="currentColor" />
    </svg>
  );
}

function Code128BarcodeSvg() {
  const bars = [
    [2, 2], [6, 1], [9, 3], [14, 1], [17, 2], [22, 1], [25, 2], [29, 3],
    [34, 1], [37, 2], [41, 1], [44, 3], [49, 2], [53, 1], [56, 2], [60, 1],
    [63, 3], [68, 1], [71, 2], [75, 2], [79, 1], [82, 3], [87, 1], [90, 2],
    [94, 1], [97, 2], [101, 3], [106, 1], [109, 2], [113, 1], [116, 2],
    [120, 3], [125, 1], [128, 2], [132, 1], [135, 2], [139, 3], [144, 1],
    [147, 2], [151, 2], [155, 1], [158, 3],
  ];
  return (
    <svg
      viewBox="0 0 164 36"
      className="h-9 w-auto text-slate-900"
      role="img"
      aria-label="Código de barras del recibo"
    >
      {bars.map(([x, w]) => (
        <rect key={x} x={x} y="0" width={w} height="36" fill="currentColor" />
      ))}
    </svg>
  );
}

const ACCOMPANIMENT_STEPS = [
  {
    step: "1",
    title: "Empieza hoy sin enredos",
    desc: "Organiza tus ventas, caja e inventario con recibos internos aunque todavía no tengas RNC.",
  },
  {
    step: "2",
    title: "Te guiamos en tu formalización",
    desc: "Te orientamos con tu RNC, secuencias NCF y reportes 606/607/608 para que tu contable trabaje sin fricción.",
  },
  {
    step: "3",
    title: "Certificación e-CF acompañada",
    desc: "Caminamos contigo en el proceso ante la DGII hasta configurar tu emisor electrónico y emitir tu primer e-NCF.",
  },
];

export function DgiiInteractiveSection() {
  const [mode, setMode] = useState<ReceiptMode>("ecf");

  return (
    <section
      id="dgii"
      className="scroll-mt-24 border-b border-slate-200/80 bg-gradient-to-b from-primary-soft/45 to-white py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left copy + Acompañamiento creativo */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-3.5 py-1 text-xs font-semibold text-primary-deep shadow-xs">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Cumplimiento Fiscal · DGII RD
          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Formalízate a tu ritmo, sin caminar solo
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            ¿Aún no tienes RNC?{" "}
            <strong className="font-semibold text-foreground">
              Empieza a vender y ordenar tu negocio hoy mismo
            </strong>{" "}
            con recibos claros para tus clientes. Cuando decidas dar el paso fiscal, SellAlleS cumple con Comprobantes Fiscales (NCF) y{" "}
            <strong className="font-semibold text-foreground">
              Facturación Electrónica (e-CF, Ley 32-23)
            </strong>
            .
          </p>

          {/* Creative Accompaniment Roadmap Card */}
          <div className="mt-7 rounded-2xl border border-primary/20 bg-white p-5 shadow-[0_14px_34px_-16px_rgba(2,132,199,0.2)] sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Acompañamiento paso a paso
                </p>
                <h3 className="text-base font-bold text-foreground">
                  Te acompañamos en tu formalización y certificación e-CF
                </h3>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {ACCOMPANIMENT_STEPS.map((item) => (
                <div key={item.step} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Orientación directa por nuestro equipo en RD
              </span>
              <WhatsAppLink
                message="Hola, me interesa conocer cómo me acompañan en la formalización y certificación de Facturación Electrónica (e-CF) con SellAlleS"
                className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-primary transition-all duration-200 hover:bg-primary-soft/60 hover:text-primary-hover active:scale-[0.98]"
              >
                <MessageCircle className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
                Hablar sobre certificación
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </WhatsAppLink>
            </div>
          </div>
        </div>

        {/* Right: Real SaaS Receipt Replica (matching receipt-content.tsx) */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_20px_50px_-15px_rgba(11,18,32,0.14)] sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Así se ven los recibos reales en SellAlleS
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                58mm / 80mm / PDF
              </span>
            </div>

            {/* Animated gliding Segmented Toggle */}
            <div
              role="tablist"
              aria-label="Formato real de recibo en SellAlleS"
              className="relative grid grid-cols-2 rounded-xl bg-slate-100 p-1"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-white shadow-sm ring-1 ring-slate-200/60 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mode === "ecf" ? "translate-x-full" : "translate-x-0"
                }`}
              />
              <button
                type="button"
                role="tab"
                aria-selected={mode === "interno"}
                onClick={() => setMode("interno")}
                className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] ${
                  mode === "interno"
                    ? "text-foreground"
                    : "text-slate-600 hover:text-foreground"
                }`}
              >
                <Receipt className="h-3.5 w-3.5 text-slate-500" />
                Recibo sin NCF
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "ecf"}
                onClick={() => setMode("ecf")}
                className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] ${
                  mode === "ecf"
                    ? "text-foreground"
                    : "text-slate-600 hover:text-foreground"
                }`}
              >
                <FileCheck2 className="h-3.5 w-3.5 text-primary" />
                Recibo con e-CF
              </button>
            </div>

            {/* Authentic SellAlleS ReceiptContent replica */}
            <div
              key={mode}
              className="animate-panel-in mt-4 rounded-xl border border-slate-200/90 bg-white p-5 text-slate-800 shadow-inner"
            >
              {/* ReceiptHeader */}
              <div className="space-y-1 text-left">
                <h3 className="text-center font-sans text-base font-semibold text-foreground">
                  TECNOCEL &amp; ACCESORIOS RD
                </h3>
                <div className="text-center text-[11px] leading-snug text-slate-500">
                  <p>Av. 27 de Febrero #142, Santo Domingo</p>
                  {mode === "ecf" && <p>RNC: 132-48910-5</p>}
                  <p>Tel: (809) 555-0192</p>
                </div>

                <hr className="my-2 border-slate-200" />

                <div className="space-y-0.5 pt-0.5 text-[11px] uppercase leading-snug text-slate-700">
                  <p className="font-semibold text-foreground">Recibo de Venta</p>
                  <p>ID: #A4F82C1D</p>
                  <p>Fecha: 3/12/2026, 2:45:12 p. m.</p>
                  <p>Sucursal: Sucursal Naco</p>
                  <p>Le atendió: Luis M.</p>
                </div>

                <hr className="my-2 border-slate-200" />

                <div className="pt-0.5 text-[11px] text-slate-700">
                  <p className="font-semibold uppercase text-foreground">
                    CLIENTE: Consumidor Final
                  </p>
                </div>

                {mode === "ecf" && (
                  <>
                    <hr className="my-2 border-slate-200" />
                    <div className="space-y-0.5 pt-0.5 text-[11px] text-foreground">
                      <p className="font-semibold">
                        Factura de Consumo Electrónica
                      </p>
                      <p className="font-semibold">e-NCF: E320000000148</p>
                    </div>
                  </>
                )}
              </div>

              {/* ReceiptItems */}
              <div className="mt-3 space-y-2.5 border-y border-dashed border-slate-400/70 py-3 font-mono text-[11px] text-slate-800">
                <div>
                  <p className="font-medium text-foreground">
                    Funda MagSafe iPhone 15
                  </p>
                  <div className="flex justify-between pl-2 tabular-nums">
                    <span>1 x RD$1,250.00</span>
                    <span>RD$1,250.00</span>
                  </div>
                  {mode === "ecf" && (
                    <div className="flex justify-between pl-2 text-slate-500 tabular-nums">
                      <span>ITBIS incl.</span>
                      <span>RD$190.68</span>
                    </div>
                  )}
                </div>

                <div>
                  <p className="font-medium text-foreground">
                    Cargador USB-C 20W
                  </p>
                  <div className="flex justify-between pl-2 tabular-nums">
                    <span>1 x RD$950.00</span>
                    <span>RD$950.00</span>
                  </div>
                  {mode === "ecf" && (
                    <div className="flex justify-between pl-2 text-slate-500 tabular-nums">
                      <span>ITBIS incl.</span>
                      <span>RD$144.92</span>
                    </div>
                  )}
                </div>
              </div>

              {/* ReceiptTotals */}
              <div className="pt-3">
                <div className="space-y-0.5 text-[11px] text-slate-700 tabular-nums">
                  <div className="flex justify-between">
                    <span className="font-medium uppercase">
                      Total de Artículos:
                    </span>
                    <span>2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="uppercase">Subtotal:</span>
                    <span>
                      {mode === "ecf" ? "RD$1,864.41" : "RD$2,200.00"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="uppercase">
                      {mode === "ecf" ? "ITBIS Incluido:" : "ITBIS Total:"}
                    </span>
                    <span>{mode === "ecf" ? "RD$335.59" : "RD$0.00"}</span>
                  </div>
                </div>

                <hr className="my-2 border-dashed border-slate-300" />

                <div className="flex items-baseline justify-between font-bold text-foreground tabular-nums">
                  <span className="text-sm uppercase">TOTAL:</span>
                  <span className="text-base">RD$2,200.00</span>
                </div>

                <hr className="my-2 border-slate-200" />

                <div className="space-y-1 text-xs text-slate-700 tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="uppercase">Método de Pago:</span>
                    <span className="inline-flex items-center rounded-full border border-green-600 bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-800">
                      Efectivo
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="uppercase">Monto Pagado:</span>
                    <span className="font-medium text-foreground">
                      RD$2,500.00
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-foreground">
                    <span className="uppercase">Devolución:</span>
                    <span>RD$300.00</span>
                  </div>
                </div>
              </div>

              {/* ReceiptEcf (authentic QR + securityCode + signedAt) */}
              {mode === "ecf" && (
                <div className="mt-3 flex flex-col items-center gap-1 border-t border-dashed border-slate-300 pt-3 text-center text-[11px] text-slate-700">
                  <ReceiptQrSvg />
                  <p className="mt-1 font-medium text-foreground">
                    Código de seguridad: A9K4F2
                  </p>
                  <p className="text-slate-500">
                    Fecha de firma: 03-12-2026 14:45:12
                  </p>
                </div>
              )}

              {/* Footer + Barcode + SellAlleS Web by SmartCore */}
              <div className="mt-3 text-center">
                <p className="text-[11px] font-semibold text-foreground">
                  ¡Gracias por su compra!
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  @tecnocel.rd • ventas@tecnocel.do
                </p>

                <div className="mt-3 flex justify-center border-t border-dashed border-slate-300 pt-3">
                  <Code128BarcodeSvg />
                </div>

                <div className="mt-3 border-t border-dashed border-slate-300 pt-2">
                  <p className="font-mono text-[10px] text-slate-400">
                    SellAlleS Web <span className="opacity-70">by SmartCore</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
