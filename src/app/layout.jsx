import "../index.css";
import localFont from "next/font/local";
import { PortfolioProvider } from "../context/PortfolioContext";
import { StudioThemeProvider } from "../context/ThemeContext";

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
  title: "A S M Maghferat Takmim | Full-Stack Web, Mobile & AI Developer",
  description:
    "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications with clean UI/UX and strong architecture.",
  icons: {
    icon: "/assets/Takmim (2).jpg",
  },
  openGraph: {
    title: "A S M Maghferat Takmim — Full-Stack Web, Mobile & AI Developer",
    description:
      "4+ years building scalable Web & Mobile apps, AI integrations, and clean UI/UX digital products.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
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
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased min-h-screen relative selection:bg-ice selection:text-[#06090E] font-sans">
        <StudioThemeProvider>
          <PortfolioProvider>{children}</PortfolioProvider>
        </StudioThemeProvider>
      </body>
    </html>
  );
}
