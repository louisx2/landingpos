import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SellAlleS — Punto de Venta en la nube para tu negocio en RD",
  description:
    "POS web multi-sucursal para República Dominicana con inventario en tiempo real, crédito y financiamiento, reportes claros y Facturación Electrónica (e-CF) DGII. Empieza gratis.",
  openGraph: {
    title: "SellAlleS — Punto de Venta en la nube para tu negocio en RD",
    description:
      "POS web multi-sucursal para República Dominicana con inventario en tiempo real, crédito y financiamiento, reportes claros y Facturación Electrónica (e-CF) DGII.",
    type: "website",
    locale: "es_DO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-primary/15 selection:text-primary-deep">
        {children}
      </body>
    </html>
  );
}
