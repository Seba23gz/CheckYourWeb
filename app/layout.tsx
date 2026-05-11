import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CheckYourWeb AI | Páginas web con IA",
  description: "Desarrollo web profesional utilizando Inteligencia Artificial. Rápido, adaptado a tu negocio y con diseño premium.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
