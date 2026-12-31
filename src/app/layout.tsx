import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { ArrowUpRight } from "@/components/Icons";
import { isExternal } from "@/components/ui";
import { nav, secondaryNav, site, socials } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

// Italic only, for the few words that carry the hand-drawn underline.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: "italic",
  axes: ["WONK", "opsz"],
});

const title = `${site.name} — Founder, Orvexa Labs · Cybersecurity & Software`;

// The social card image comes from app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#c1b4fa",
};

// Runs before the first paint. `motion` switches on every entrance; it is left
// off for reduced motion, and taken away if the script that plays them hasn't
// arrived after four seconds, so nothing can stay hidden.
const prepare = `(function(d){
d.classList.add("js");
if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
d.classList.add("motion");
setTimeout(function(){"motionReady" in d.dataset||d.classList.remove("motion")},4000);
})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Smooth scrolling for in-page anchors only; route changes jump instantly
      // so they never fight the page transition.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${fraunces.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prepare }} />
      </head>
      <body className="min-h-svh font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer data-tone="lilac" className="tone-lilac">
      <div className="wrap">
        <div className="border-t border-line-strong py-8">
          <div className="flex flex-col gap-x-10 gap-y-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-display text-xl font-bold tracking-tight">{site.name}</p>
            <ul className="flex flex-wrap gap-x-8">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(isExternal(s.href) && { target: "_blank", rel: "noopener noreferrer" })}
                    className="link !gap-2"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-col gap-4 text-sm lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6">
                {[...nav, ...secondaryNav].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block py-2.5 hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p>© {new Date().getFullYear()}. Built with Next.js, TypeScript and Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
