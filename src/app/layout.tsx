import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingChat from "@/components/FloatingChat";
import AlertBanner from "@/components/AlertBanner";

const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });

const BASE_PATH = "/pemirasttnf-25";
const SITE_URL = `https://web.oktaa.my.id${BASE_PATH}`;
const metadataBase = new URL(SITE_URL);
const metadataTitle = "PEMIRA IM STTNF 2025";
const metadataDescription = "PEMIRA IM STTNF 2025 adalah pemilihan raya mahasiswa STT Terpadu Nurul Fikri untuk memilih Presiden Mahasiswa dan Wakil Presiden Mahasiswa periode 2026–2027.";

export const metadata: Metadata = {
    metadataBase,
    title: metadataTitle,
    description: metadataDescription,
    alternates: {
        canonical: SITE_URL,
    },
    icons: {
        icon: `${BASE_PATH}/icons/favicon.ico`,
        apple: `${BASE_PATH}/icons/apple-touch-icon.png`
    },
    keywords: [
        "pemira sttnf",
        "pemira sttnf 2025-2026",
        "pemira nurul fikri",
        "pemilihan raya mahasiswa sttnf",
        "pemilihan raya mahasiswa stt terpadu nurul fikri",
        "website pemira sttnf",
        "e-voting pemira sttnf",
        "voting online sttnf",
        "stt terpadu nurul fikri",
        "kampus nurul fikri"
    ],
    manifest: `${BASE_PATH}/icons/site.webmanifest`,
    openGraph: {
        title: metadataTitle,
        description: metadataDescription,
        siteName: metadataTitle,
        url: SITE_URL,
        type: "website",
        images: [
            {
                url: "https://cdn.pemira.oktaa.my.id/og-banner.png",
                width: 1200,
                height: 630,
                alt: metadataTitle
            }
        ]
    },
    twitter: {
        title: metadataTitle,
        description: metadataDescription,
        card: "summary_large_image",
        images: [
            {
                url: "https://cdn.pemira.oktaa.my.id/og-banner.png",
                width: 1200,
                height: 630,
                alt: metadataTitle
            }
        ]
    }
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="id">
            <body className={`${plusJakarta.variable} ${outfit.variable} font-sans antialiased text-slate-900`}>
                <div className="flex flex-col min-h-screen">
                    <AlertBanner />
                    <Navbar />
                    <main className="grow">
                        {/* Background Decor */}
                        {children}
                    </main>
                    <Footer />
                    <FloatingChat />
                </div>
                <Script
                    src="https://cloud.umami.is/script.js"
                    data-website-id="895c8390-4014-4558-864d-051df20f1cbf"
                    strategy="afterInteractive"
                />
            </body>
        </html>
    );
}
