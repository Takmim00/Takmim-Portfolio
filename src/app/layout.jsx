import "../index.css";
import "react-toastify/dist/ReactToastify.css";
import { PortfolioProvider } from "../context/PortfolioContext";
import FloatingParticles from "../component/FloatingParticles";

export const metadata = {
  title: "A S M Maghferat Takmim | Frontend Developer",
  description:
    "Frontend Developer specializing in React, Next.js, and modern UI/UX design. Delivering responsive, high-performance web applications.",
  icons: {
    icon: "/assets/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className="dark scroll-smooth">
      <body className="bg-black text-white antialiased min-h-screen relative selection:bg-amber-500 selection:text-black font-sans">
        <PortfolioProvider>
          <FloatingParticles count={60} />
          <div className="relative z-10">{children}</div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
