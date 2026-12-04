import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  APP_LOGIN_URL,
  APP_REGISTER_URL,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from "@/lib/config";
import { SellAlleSLogo } from "@/components/SellAlleSLogo";
import { WhatsAppLink } from "@/components/WhatsAppLink";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FinalCtaAndFooter() {
  return (
    <>
      {/* CTA Final */}
      <section className="relative overflow-hidden bg-[#0B1220] bg-grid-dark py-20 sm:py-24">
        {/* Radial glows */}
        <div
          aria-hidden="true"
          className="glow-blue pointer-events-none absolute -left-24 top-0 h-[28rem] w-[28rem]"
        />
        <div
          aria-hidden="true"
          className="glow-orange pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem]"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-sky-200">
            14 días gratis del Plan Pro · Sin tarjeta
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Toma el control de tu negocio hoy
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Organiza tus ventas, controla el inventario de todas tus sucursales y cuenta con nuestro acompañamiento cuando decidas formalizarte y certificarte en e-CF.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={APP_REGISTER_URL}
              className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl active:translate-y-0 active:scale-[0.98] sm:w-auto"
            >
              Probar Pro 14 días gratis
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <WhatsAppLink
              message="Hola, quiero más información sobre SellAlleS para mi negocio"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0 active:scale-[0.98] sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 text-emerald-400 transition-transform duration-200 group-hover:scale-110" />
              Hablar por WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      {/* Invitación a Instagram */}
      <section className="border-t border-slate-200/80 bg-surface py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white px-6 py-6 text-center shadow-xs sm:flex-row sm:px-8 sm:text-left">
            <div className="flex flex-col items-center gap-3.5 sm:flex-row">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm">
                <InstagramIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
                  Síguenos en Instagram{" "}
                  <span className="text-primary">@sellalles.rd</span>
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                  Novedades de próximos módulos, consejos prácticos para negocios en RD y guías sobre DGII y e-CF.
                </p>
              </div>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-foreground shadow-2xs transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm active:translate-y-0 active:scale-[0.98]"
            >
              <InstagramIcon className="h-4 w-4 text-[#DD2A7B] transition-transform duration-200 group-hover:scale-110" />
              Seguir a @sellalles.rd
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-1">
            <Link href="#" className="inline-flex items-center gap-2.5">
              <SellAlleSLogo className="h-8 w-8 shrink-0" />
              <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
                SellAlleS
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              El punto de venta web diseñado para impulsar el crecimiento ordenado de las PYMES en República Dominicana.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-foreground">
              Producto
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="#caracteristicas"
                  className="transition-colors hover:text-primary"
                >
                  Características
                </Link>
              </li>
              <li>
                <Link
                  href="#como-funciona"
                  className="transition-colors hover:text-primary"
                >
                  Cómo funciona
                </Link>
              </li>
              <li>
                <Link
                  href="#migracion"
                  className="transition-colors hover:text-primary"
                >
                  Migración asistida
                </Link>
              </li>
              <li>
                <Link href="#dgii" className="transition-colors hover:text-primary">
                  DGII y certificación e-CF
                </Link>
              </li>
              <li>
                <Link href="#precios" className="transition-colors hover:text-primary">
                  Precios
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-foreground">
              Cuenta
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href={APP_LOGIN_URL} className="transition-colors hover:text-primary">
                  Iniciar sesión
                </a>
              </li>
              <li>
                <a href={APP_REGISTER_URL} className="transition-colors hover:text-primary">
                  Probar Pro 14 días gratis
                </a>
              </li>
              <li>
                <Link href="#faq" className="transition-colors hover:text-primary">
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-foreground">
              Contacto
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <WhatsAppLink
                  message="Hola, necesito soporte técnico con SellAlleS"
                  className="transition-colors hover:text-primary"
                >
                  Soporte Técnico (WhatsApp)
                </WhatsAppLink>
              </li>
              <li>
                <WhatsAppLink
                  message="Hola, quiero más información sobre SellAlleS para mi negocio"
                  className="transition-colors hover:text-primary"
                >
                  Ventas · {WHATSAPP_DISPLAY}
                </WhatsAppLink>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  Instagram · @sellalles.rd
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-100 px-4 pt-8 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} SellAlleS. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
