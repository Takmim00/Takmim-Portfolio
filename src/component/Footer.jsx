"use client";

import { usePortfolio } from "../context/PortfolioContext";
import { BsLinkedin } from "react-icons/bs";
import { FaFacebookSquare } from "react-icons/fa";
import { FaGithubAlt } from "react-icons/fa6";

const Footer = () => {
  const { portfolioData } = usePortfolio();
  const footer = portfolioData?.footer || {};
  const social = portfolioData?.social || {};

  return (
    <footer className="footer footer-center bg-base-200/50 backdrop-blur-md text-base-content rounded-t-2xl p-10 border-t border-gray-800/80">
      <nav className="grid grid-flow-col gap-6">
        {(footer.links || []).map((link, index) => (
          <a
            key={index}
            href={link.href}
            className="link link-hover text-gray-400 hover:text-amber-400 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-6">
          {social.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-amber-400 transition-colors"
              aria-label="LinkedIn profile"
            >
              <BsLinkedin className="w-5 h-5" />
            </a>
          )}
          {social.github && (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-amber-400 transition-colors"
              aria-label="GitHub profile"
            >
              <FaGithubAlt className="w-5 h-5" />
            </a>
          )}
          {social.facebook && (
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-amber-400 transition-colors"
              aria-label="Facebook profile"
            >
              <FaFacebookSquare className="w-5 h-5" />
            </a>
          )}
        </div>
      </nav>
      <aside>
        <p className="text-gray-500 text-sm">
          {footer.copyright || `Copyright © ${new Date().getFullYear()} - All rights reserved by Takmim`}
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
