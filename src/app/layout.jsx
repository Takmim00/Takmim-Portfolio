import "../index.css";
import "react-toastify/dist/ReactToastify.css";
import { PortfolioProvider } from "../context/PortfolioContext";

export const metadata = {
  title: "A S M Maghferat Takmim | Frontend Developer",
  description:
    "Frontend Developer passionate about crafting modern, responsive, and interactive web applications.",
  icons: {
    icon: "/assets/Takmim (2).jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className="dark scroll-smooth">
      <body className="bg-[#070a13] text-white antialiased min-h-screen relative selection:bg-indigo-500 selection:text-white font-sans">
        <PortfolioProvider>
          <div className="relative z-10">{children}</div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
