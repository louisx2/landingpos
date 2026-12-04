"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "¿Cómo funciona la prueba gratis de 14 días?",
    a: "Al crear tu cuenta sin tarjeta de crédito obtienes acceso durante 14 días al Plan Pro completo para probar ventas, inventario, cotizaciones, envíos por WhatsApp y reportes con tu propio negocio. Al terminar el período, decides si continúas en Pro, pasas al Plan Básico o solicitas un plan Empresarial.",
  },
  {
    q: "¿SellAlleS cumple con la Facturación Electrónica (e-CF) de la DGII?",
    a: "Sí. A partir de los planes Pro y Empresarial, SellAlleS cumple con los estándares de Facturación Electrónica (e-CF, Ley 32-23) y comprobantes NCF tradicionales. El alta y la certificación ante la DGII se coordinan aparte según tu negocio, y nuestro equipo te acompaña paso a paso en tu formalización y certificación electrónica.",
  },
  {
    q: "¿Necesito estar formalizado en la DGII para empezar?",
    a: "No para empezar. Puedes usar SellAlleS desde hoy con recibos de venta internos para controlar tu inventario, caja y ventas aunque todavía no tengas RNC. Cuando decidas formalizarte, te guiamos y activamos tus comprobantes fiscales.",
  },
  {
    q: "¿Funciona si tengo varias sucursales o almacenes?",
    a: "Sí. En los planes Pro y Empresarial puedes administrar varias sucursales, revisar ventas e inventario por local o consolidados, y trasladar mercancía entre tiendas y almacenes desde una sola cuenta.",
  },
  {
    q: "¿Qué equipos necesito? ¿Puedo enviar facturas por WhatsApp o correo?",
    a: "Al ser 100% web, solo necesitas un navegador en tu PC, laptop, tablet o celular. Es compatible con impresoras térmicas de 58mm/80mm y lectores de código de barras USB/Bluetooth, y además puedes enviar facturas, cotizaciones y planes de pago en PDF directamente por WhatsApp o correo electrónico.",
  },
  {
    q: "¿Mis datos e información financiera están seguros?",
    a: "Totalmente. Tu información se respalda en la nube con acceso cifrado y datos aislados por empresa. Solo tú y los empleados a los que les otorgues permisos pueden ver tus reportes y movimientos.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-slate-200/80 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
            Resolvemos tus dudas
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Todo lo que necesitas saber sobre SellAlleS, los planes, equipos compatibles y formalización DGII.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-200 ${
                  isOpen
                    ? "border-primary/30 shadow-sm"
                    : "border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-slate-50/60 active:scale-[0.995]"
                >
                  <span className="font-display text-base font-bold text-foreground sm:text-lg">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${index}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
