const STEPS = [
  {
    number: "01",
    title: "Crea tu cuenta gratis",
    description:
      "Regístrate en segundos sin tarjeta de crédito. No necesitas RNC ni estar formalizado para comenzar a organizar tu negocio.",
  },
  {
    number: "02",
    title: "Configura sucursales y productos",
    description:
      "Define tus locales, agrega tus primeros artículos con precios en RD$ y asigna roles a tu equipo en minutos.",
  },
  {
    number: "03",
    title: "Abre caja y empieza a vender",
    description:
      "Registra ventas, controla tus cuentas por cobrar y emite tickets o comprobantes desde tu PC, tablet o celular.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-24 border-y border-slate-200/80 bg-surface py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
            Puesta en marcha rápida
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Empieza en minutos, no en meses
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Sin instalaciones complicadas ni técnicos en sitio. Comienza a facturar hoy mismo.
          </p>
        </div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* Connector line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-px bg-slate-200 md:block"
          />

          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-xs"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary font-mono text-lg font-bold text-white shadow-md shadow-primary/25">
                {step.number}
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
