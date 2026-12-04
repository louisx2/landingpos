"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/lib/config";
import { SellAlleSLogo } from "@/components/SellAlleSLogo";

const NAV_LINKS = [
  { id: "caracteristicas", href: "#caracteristicas", label: "Características" },
  { id: "como-funciona", href: "#como-funciona", label: "Cómo funciona" },
  { id: "dgii", href: "#dgii", label: "DGII y e-CF" },
  { id: "precios", href: "#precios", label: "Precios" },
  { id: "faq", href: "#faq", label: "Preguntas" },
];

const HEADER_ANCHOR = 140;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const hoverPillRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const sectionTopsRef = useRef<{ id: string; top: number }[]>([]);
  const lockRef = useRef(false);
  const unlockTimerRef = useRef<number | undefined>(undefined);
  const scheduleRef = useRef<() => void>(() => {});

  const syncPill = useCallback((id: string | null) => {
    const pill = pillRef.current;
    if (!pill) return;
    if (!id) {
      pill.style.opacity = "0";
      return;
    }
    const el = linkRefs.current[id];
    if (!el) return;
    pill.style.transform = `translateX(${el.offsetLeft}px)`;
    pill.style.width = `${el.offsetWidth}px`;
    pill.style.opacity = "1";
  }, []);

  const showHoverPill = useCallback((id: string) => {
    const hoverPill = hoverPillRef.current;
    const el = linkRefs.current[id];
    if (!hoverPill || !el) return;
    hoverPill.style.transform = `translateX(${el.offsetLeft}px)`;
    hoverPill.style.width = `${el.offsetWidth}px`;
    hoverPill.style.opacity = "1";
  }, []);

  const hideHoverPill = useCallback(() => {
    const hoverPill = hoverPillRef.current;
    if (!hoverPill) return;
    hoverPill.style.opacity = "0";
  }, []);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      sectionTopsRef.current = NAV_LINKS.map((l) => {
        const el = document.getElementById(l.id);
        return {
          id: l.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : Infinity,
        };
      });
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const isScrolled = y > 12;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progressBarRef.current) {
        const ratio =
          docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (lockRef.current) {
        window.clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = window.setTimeout(() => {
          lockRef.current = false;
          schedule();
        }, 160);
        return;
      }

      let current: string | null = null;
      for (const s of sectionTopsRef.current) {
        if (s.top - HEADER_ANCHOR <= y) current = s.id;
      }
      if (docHeight > 0 && y >= docHeight - 4) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    scheduleRef.current = schedule;
    measure();
    schedule();

    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(unlockTimerRef.current);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
    };
  }, []);

  useEffect(() => {
    syncPill(activeId);
    const onResize = () => syncPill(activeId);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, syncPill]);

  const handleNavClick = (id: string | null) => {
    lockRef.current = true;
    setActiveId(id);
    window.clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = window.setTimeout(() => {
      lockRef.current = false;
      scheduleRef.current();
    }, 1200);
  };

  const activeLink = NAV_LINKS.find((l) => l.id === activeId);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div
        className={`relative mx-auto max-w-7xl overflow-hidden rounded-2xl border transition-[box-shadow,border-color,background-color] duration-200 ${
          scrolled
            ? "border-slate-200/95 bg-white/95 shadow-[0_14px_38px_-12px_rgba(11,18,32,0.14)]"
            : "border-slate-200/75 bg-white/90 shadow-[0_4px_20px_-8px_rgba(11,18,32,0.06)]"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-5">
          {/* Brand */}
          <a
            href="#"
            onClick={() => handleNavClick(null)}
            className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <SellAlleSLogo className="h-9 w-9 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-105 group-active:scale-95" />
            <span className="font-display text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              SellAlleS
            </span>
          </a>

          {/* Desktop segmented pill navigation with magnetic hover + springy active pill */}
          <nav
            aria-label="Navegación principal"
            onMouseLeave={hideHoverPill}
            className="relative hidden lg:flex items-center gap-0.5 rounded-full border border-slate-200/80 bg-slate-100/80 p-1"
          >
            {/* Magnetic hover spotlight pill */}
            <span
              ref={hoverPillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-slate-200/70 opacity-0 transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />

            {/* Springy active section pill */}
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-white opacity-0 shadow-[0_2px_10px_-2px_rgba(2,132,199,0.22)] ring-1 ring-primary/15 transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.34,1.28,0.64,1)]"
            />

            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  ref={(el) => {
                    linkRefs.current[link.id] = el;
                  }}
                  aria-current={isActive ? "location" : undefined}
                  onMouseEnter={() => showHoverPill(link.id)}
                  onFocus={() => showHoverPill(link.id)}
                  onBlur={hideHoverPill}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13px] transition-[color,transform] duration-200 active:scale-[0.96] ${
                    isActive
                      ? "font-semibold text-primary-deep"
                      : "font-medium text-slate-600 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={APP_LOGIN_URL}
              className="rounded-full px-4 py-2 text-[13px] font-semibold text-slate-700 transition-[background-color,color,transform] duration-200 hover:bg-slate-100 hover:text-foreground active:scale-[0.96]"
            >
              Iniciar sesión
            </a>
            <a
              href={APP_REGISTER_URL}
              className="btn-sheen group inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-accent to-orange-600 px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(249,115,22,0.65)] ring-1 ring-inset ring-white/20 transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_22px_-6px_rgba(249,115,22,0.75)] active:translate-y-0 active:scale-[0.97]"
            >
              Probar Pro 14 días
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile current-section pill + animated menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            {activeLink && (
              <span
                key={activeLink.id}
                className="animate-panel-in inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary-deep"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {activeLink.label}
              </span>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 transition-[background-color,border-color,transform] duration-200 hover:border-slate-300 hover:bg-slate-50 active:scale-95"
            >
              <span className="relative h-5 w-5">
                <Menu
                  className={`absolute inset-0 h-5 w-5 transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen
                      ? "rotate-90 scale-75 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                />
                <X
                  className={`absolute inset-0 h-5 w-5 transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-75 opacity-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Smooth CSS-grid animated mobile panel with staggered cascade */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-slate-200/75 px-4 pb-5 pt-3">
              <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        handleNavClick(link.id);
                        setMobileOpen(false);
                      }}
                      style={{
                        transitionDelay: mobileOpen ? `${index * 40}ms` : "0ms",
                      }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-[transform,opacity,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                        mobileOpen
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      } ${
                        isActive
                          ? "bg-primary-soft/85 text-primary-deep"
                          : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-primary" />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div
                style={{
                  transitionDelay: mobileOpen
                    ? `${NAV_LINKS.length * 40}ms`
                    : "0ms",
                }}
                className={`mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0"
                }`}
              >
                <a
                  href={APP_LOGIN_URL}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-[background-color,transform] duration-200 hover:bg-slate-50 active:scale-[0.98]"
                >
                  Iniciar sesión
                </a>
                <a
                  href={APP_REGISTER_URL}
                  onClick={() => setMobileOpen(false)}
                  className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-accent to-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-[transform,filter] duration-200 hover:brightness-105 active:scale-[0.98]"
                >
                  Probar Pro 14 días gratis
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle bottom scroll progress bar (GPU transform, zero React re-renders) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-slate-100/70"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary via-sky-400 to-accent will-change-transform"
          />
        </div>
      </div>
    </header>
  );
}
