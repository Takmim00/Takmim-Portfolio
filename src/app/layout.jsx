import "../index.css";
import localFont from "next/font/local";
import { PortfolioProvider } from "../context/PortfolioContext";
import { StudioThemeProvider } from "../context/ThemeContext";
import PortfolioShell from "../component/PortfolioShell";
import { getSiteUrl } from "../utils/siteUrl";

const preloaderFont = localFont({
  src: "../assets/fonts/Unbounded.woff2",
  weight: "200 900",
  variable: "--font-preloader",
  display: "swap",
});

const syne = localFont({
  src: "../assets/fonts/Syne.woff2",
  weight: "400 800",
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../assets/fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../assets/fonts/SpaceGrotesk.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
  display: "swap",
});

const jakarta = localFont({
  src: "../assets/fonts/PlusJakartaSans.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../assets/fonts/JetBrainsMono.woff2",
  weight: "300 700",
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },
  title: "A S M Maghferat Takmim | Full-Stack Web, Mobile & AI Developer",
  description:
    "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications with clean UI/UX and strong architecture.",
  icons: {
    icon: "/favicon-mt.png",
    shortcut: "/favicon-mt.png",
    apple: "/favicon-mt.png",
  },
  openGraph: {
    title: "A S M Maghferat Takmim — Full-Stack Web, Mobile & AI Developer",
    description:
      "4+ years building scalable Web & Mobile apps, AI integrations, and clean UI/UX digital products.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${preloaderFont.variable} ${syne.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('takmim_ice_theme');
                  var mode = t === 'light' ? 'light' : 'dark';
                  document.documentElement.classList.toggle('dark', mode === 'dark');
                  document.documentElement.classList.toggle('light', mode === 'light');
                  var isAdmin = window.location.pathname.indexOf('/admin') === 0;
                  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  if (!isAdmin && !reduced) {
                    document.documentElement.classList.add('preloader-active');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased min-h-screen relative selection:bg-gold selection:text-[#080A0F] font-sans">
        <StudioThemeProvider>
          <PortfolioProvider>
            <PortfolioShell>{children}</PortfolioShell>
          </PortfolioProvider>
        </StudioThemeProvider>
      </body>
    </html>
  );
}
