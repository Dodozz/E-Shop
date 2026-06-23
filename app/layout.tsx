import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "E-Shop MVP",
    template: "%s | E-Shop MVP",
  },
  description: "Prototipo visual de tienda e-commerce premium con catalogo mock.",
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
