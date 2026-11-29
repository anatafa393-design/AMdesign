import type { Metadata } from "next";
import { Inter, Syne, Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/navbar";
import CustomCursor from "@/components/ui/custom-cursor";
import LoadingScreen from "@/components/ui/loading-screen";
import SmoothScroll from "@/components/ui/smooth-scroll";
import { LanguageProvider } from "@/context/LanguageContext";
import MetaPixel from "@/components/MetaPixel";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Trendy and artistic font for headings
const syne = Syne({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Modern & Elegant Arabic Font
const tajawal = Tajawal({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://a-mdesign.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "أحمد الجمال | المصمم أحمد الجمال — مصمم جرافيك وهويات بصرية | Ahmed Aljammal",
    template: "%s | المصمم أحمد الجمال — Ahmed Aljammal",
  },
  description:
    "الموقع الرسمي ومعرض أعمال المصمم أحمد الجمال (احمد الجمال مصمم جرافيك - Ahmed Aljammal). متخصص في تصميم الهويات البصرية، الشعارات، بروفايل الشركات، تغليف المنتجات، وتصميم المواقع الإلكترونية.",
  keywords: [
    "احمد الجمال",
    "أحمد الجمال",
    "المصمم احمد الجمال",
    "المصمم أحمد الجمال",
    "احمد الجمال مصمم جرافيك",
    "أحمد الجمال مصمم جرافيك",
    "مصمم جرافيك احمد الجمال",
    "مصمم هويات بصرية احمد الجمال",
    "تصميم شعارات احمد الجمال",
    "تصميم بروفايل شركات",
    "Ahmed Aljammal",
    "Ahmed Al-Jammal",
    "Ahmed Elgammal",
    "Ahmed El-Gammal",
    "Ahmed Aljamal",
    "Ahmed Elgamal",
    "Ahmed Aljammal Graphic Designer",
    "AMdesign",
    "am_designart",
  ],
  authors: [{ name: "أحمد الجمال | Ahmed Aljammal", url: siteUrl }],
  creator: "أحمد الجمال | Ahmed Aljammal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "أحمد الجمال | المصمم أحمد الجمال — مصمم جرافيك وهويات بصرية | Ahmed Aljammal",
    description:
      "معرض أعمال المصمم أحمد الجمال (احمد الجمال مصمم جرافيك - Ahmed Aljammal). تصميم هويات بصرية، شعارات، بروفايل شركات، وتصميم مواقع احترافية.",
    url: siteUrl,
    siteName: "المصمم أحمد الجمال | Ahmed Aljammal",
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "أحمد الجمال | المصمم أحمد الجمال — مصمم جرافيك | Ahmed Aljammal",
    description:
      "معرض أعمال المصمم أحمد الجمال (احمد الجمال مصمم جرافيك - Ahmed Aljammal) — تصميم الهويات البصرية والشعارات وبروفايل الشركات والمواقع.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "أحمد الجمال | Ahmed Aljammal",
        alternateName: [
          "احمد الجمال",
          "أحمد الجمال",
          "المصمم احمد الجمال",
          "المصمم أحمد الجمال",
          "احمد الجمال مصمم جرافيك",
          "أحمد الجمال مصمم جرافيك",
          "Ahmed Aljammal",
          "Ahmed Al-Jammal",
          "Ahmed Elgammal",
          "Ahmed El-Gammal",
          "Ahmed Aljamal",
          "Ahmed Elgamal",
          "AMdesign",
        ],
        jobTitle: "مصمم جرافيك وهويات بصرية | Brand & Graphic Designer",
        description:
          "المصمم أحمد الجمال (احمد الجمال مصمم جرافيك - Ahmed Aljammal) — خبير تصميم الهويات البصرية والشعارات وبروفايل الشركات وتغليف المنتجات وتطوير المواقع.",
        url: siteUrl,
        sameAs: [
          "https://www.behance.net/amdesignart/projects",
          "https://www.instagram.com/am_designart/",
          "https://www.linkedin.com/in/ahmed-mostafa-6a5855233/",
          "https://www.facebook.com/profile.php?id=61594903450540",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "المصمم أحمد الجمال | احمد الجمال مصمم جرافيك | Ahmed Aljammal",
        inLanguage: ["ar", "en"],
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <html lang="ar" className={`${inter.variable} ${syne.variable} ${tajawal.variable}`}>
      <body className="bg-[#050505] text-white selection:bg-purple-500/30 font-sans overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Server-rendered bilingual SEO block for search engine crawlers */}
        <div className="sr-only">
          <h1>أحمد الجمال | المصمم أحمد الجمال | احمد الجمال مصمم جرافيك — Ahmed Aljammal Brand & Graphic Designer</h1>
          <p>
            أهلاً بك في الموقع الرسمي ومعرض أعمال المصمم أحمد الجمال (احمد الجمال مصمم جرافيك وهويات بصرية - Ahmed Aljammal).
            يقدم المصمم احمد الجمال خدمات تصميم الهوية البصرية المتكاملة، تصميم الشعارات، تصميم بروفايل الشركات (Company Profile)،
            تصميم التغليف والعبوات، تصاميم السوشيال ميديا، وتصميم وتطوير المواقع الإلكترونية الاحترافية.
          </p>
        </div>
        <LanguageProvider>
          <MetaPixel />
          <header role="banner">
            <Navbar aria-label="Primary navigation" />
          </header>
          <main role="main" className="flex-grow">
            {children}
          </main>
          {/* Global overlays */}
          <LoadingScreen />
          <CustomCursor />
          <SmoothScroll />
          {/* Grid lines & grain / noise texture overlay */}
          <div aria-hidden="true" className="grid-lines pointer-events-none fixed inset-0 z-[1] opacity-70" />
          <div aria-hidden="true" className="grain-overlay pointer-events-none fixed inset-0 z-[9990] opacity-[0.035]" />
        </LanguageProvider>
      </body>
    </html>
  );
}
