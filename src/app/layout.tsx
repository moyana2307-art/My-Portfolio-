import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SideNav from "@/components/SideNav";
import Footer from "@/components/Footer";
import { profile } from "@/data/profile";

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Pride Panashe Moyana is a software developer and product designer from Victoria Falls, Zimbabwe, building websites, applications, and digital experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} · ${profile.role} & ${profile.secondaryRole}`,
    template: `%s · ${profile.shortName}`,
  },
  description,
  keywords: [
    "Pride Panashe Moyana",
    "software developer Zimbabwe",
    "product designer",
    "frontend developer",
    "full-stack developer",
    "React developer",
    "Next.js",
    "Victoria Falls",
    "web developer",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title: `${profile.name} · ${profile.role} & ${profile.secondaryRole}`,
    description,
    siteName: profile.shortName,
    locale: "en_ZW",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · ${profile.role} & ${profile.secondaryRole}`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  colorScheme: "light dark",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(d?'dark':'light');r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh bg-background font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <div className="relative flex min-h-svh flex-col">
          <div className="flex flex-1 flex-col border-grid">
            <SiteHeader />
            <main className="flex flex-1 flex-col">
              <div className="container-wrapper">
                <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
                  <SideNav />
                  <div
                    id="content"
                    className="flex flex-1 flex-col py-6 pr-4 lg:py-8"
                  >
                    {children}
                  </div>
                </div>
              </div>
            </main>
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
