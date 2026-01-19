import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Green-Got | La banque qui ne finance pas les fossiles",
  description: "Green-Got est la banque en ligne qui garantit que votre argent ne finance pas les énergies fossiles. Compte courant, carte bancaire éco-responsable et suivi carbone.",
  keywords: ["banque écologique", "banque verte", "green banking", "compte bancaire durable", "neobanque climat"],
  openGraph: {
    title: "Green-Got | La banque qui ne finance pas les fossiles",
    description: "Votre argent finance la transition écologique, pas les énergies fossiles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`${geistSans.variable} antialiased bg-black text-white font-sans`}>
        {children}
      </body>
    </html>
  );
}
