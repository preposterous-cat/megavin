import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ProposalButton } from "@/components/layout/ProposalButton";
import { OrganizationSchema, LocalBusinessSchema, WebSiteSchema } from "@/components/ui/JsonLd";
import { CompanyProvider } from "@/lib/company-context";
import { getCompany, getContactInfo } from "@/lib/sanity/api";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MegaVin - PT Mars Lestari | Air Minum Dalam Kemasan Berkualitas",
    template: "%s | MegaVin",
  },
  description:
    "MegaVin adalah Air Minum Dalam Kemasan (AMDK) dari PT Mars Lestari. Berdiri sejak 1994 di Banyuasin, Sumatera Selatan. Tersertifikasi SNI dan Depkes.",
  metadataBase: new URL("https://megavin.co.id"),
  keywords: [
    "MegaVin", "PT Mars Lestari", "air mineral", "AMDK", "air minum dalam kemasan",
    "Sumatera Selatan", "Palembang", "Banyuasin", "air minum berkualitas",
    "distributor air mineral", "air minum Palembang",
  ],
  openGraph: {
    title: "MegaVin - PT Mars Lestari",
    description:
      "Air Minum Dalam Kemasan Berkualitas dari Sumatera Selatan. Tersedia dalam kemasan Cup 240ml, Botol 600ml & 1500ml, dan Galon 19L.",
    type: "website",
    locale: "id_ID",
    siteName: "MegaVin",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [company, contactInfo] = await Promise.all([
    getCompany(),
    getContactInfo(),
  ]);

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <OrganizationSchema />
        <LocalBusinessSchema />
        <WebSiteSchema />
        <CompanyProvider company={company || {}} contactInfo={contactInfo || []}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer contactInfo={contactInfo} />
          <WhatsAppButton />
          <ProposalButton />
        </CompanyProvider>
      </body>
    </html>
  );
}
