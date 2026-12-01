"use client";

import emailjs from "@emailjs/browser";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";
import { SlideSwapText } from "./KineticText";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { portfolioData } = usePortfolio();
  const contact = portfolioData?.contact || {};
  const social = portfolioData?.social || {};
  const emailAddress = contact.email || "takmimm@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {}
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const serviceId = "service_e9iqelg";
      const templateId = "template_ecf26bv";
      const publicKey = "_FMPfnej307GndFRC";

      const enhancedMessage = `Subject: ${formData.subject}\n\n${formData.message}`;
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          from_name: formData.name,
          from_email: formData.email,
          to_email: emailAddress,
          subject: formData.subject,
          message: enhancedMessage,
          reply_to: formData.email,
        },
        { publicKey }
      );
      setSubmitStatus({
        type: "success",
        text: "Message sent successfully. I will get back to you shortly.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.warn(
        "EmailJS failed, attempting fallback delivery:",
        error?.status,
        error?.text || error
      );
      try {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(emailAddress)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: formData.name,
              email: formData.email,
              _subject: `[Portfolio Inquiry] ${formData.subject}`,
              message: formData.message,
              _replyto: formData.email,
              _template: "box",
            }),
          }
        );
        const data = await res.json().catch(() => ({}));
        if (res.ok && (data.success === "true" || data.success === true)) {
          setSubmitStatus({
            type: "success",
            text: "Message sent successfully. I will get back to you shortly.",
          });
          setFormData({ name: "", email: "", subject: "", message: "" });
          return;
        }
        throw new Error(data.message || "Fallback delivery failed");
      } catch (fallbackErr) {
        console.error("Failed to send email:", fallbackErr);
        setSubmitStatus({
          type: "error",
          text: `Failed to send right now. Please email directly at ${emailAddress}.`,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialItems = [
    { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: social.github, label: "GitHub" },
    { icon: FaXTwitter, href: social.twitter, label: "X" },
    { icon: FaInstagram, href: social.instagram, label: "Instagram" },
    { icon: FaDiscord, href: social.discord, label: "Discord" },
    { icon: FaFacebook, href: social.facebook, label: "Facebook" },
  ].filter((i) => i.href);

  return (
    <section id="contact" className="py-14 sm:py-20 relative">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-gold">
            04 // CONTACT
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
            Let&apos;s turn your{" "}
            <span className="font-serif italic font-normal text-gold tracking-normal">
              vision
            </span>{" "}
            into a high-performance digital product.
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl ice-card overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5 p-6 sm:p-9 bg-surface-elevated/45 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-ink">
                    Direct Channels
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary">
                    Available for full-stack web &amp; mobile engineering, AI integrations, and product collaborations.
                  </p>
                </div>

                {/* One-Click Email Copy */}
                <div className="p-4 rounded-2xl bg-canvas/55 border border-hairline space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-ice" />
                      EMAIL
                    </span>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1 text-ink hover:text-ice font-semibold transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-mint" />
                          <span className="text-mint">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="block font-display text-sm sm:text-base font-bold text-ink hover:text-ice transition-colors break-all"
                  >
                    {emailAddress}
                  </a>
                </div>

                <div className="space-y-4">
                  {contact.phone && (
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-canvas/60 border border-hairline flex items-center justify-center text-ice">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-ink-muted">
                          PHONE
                        </p>
                        <a
                          href={`tel:${contact.phone}`}
                          className="text-sm font-semibold text-ink hover:text-ice transition-colors"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.location && (
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-canvas/60 border border-hairline flex items-center justify-center text-ice">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-ink-muted">
                          LOCATION
                        </p>
                        <p className="text-sm font-semibold text-ink">
                          {contact.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-hairline space-y-3">
                <p className="font-mono text-[11px] uppercase text-ink-muted">
                  CONNECT
                </p>
                <div className="flex flex-wrap gap-2">
                  {socialItems.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-full bg-canvas/60 border border-hairline hover:border-strong text-ink-secondary hover:text-ice flex items-center justify-center transition-all hover:-translate-y-0.5"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 p-6 sm:p-9">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitStatus && (
                  <div
                    role="status"
                    className="p-4 rounded-2xl bg-surface-elevated border border-strong text-xs sm:text-sm text-ink flex items-start gap-2.5"
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-ice flex-shrink-0 mt-0.5" />
                    )}
                    <span>{submitStatus.text}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0C1914] border text-[#0D1F18] dark:text-[#F4F2EB] font-medium caret-[#146346] dark:caret-[#C8FF2E] placeholder:text-[#52665D] dark:placeholder:text-[#8BA096] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition-colors ${
                        errors.name
                          ? "border-red-400"
                          : "border-[#0D1F18]/20 dark:border-[#C8FF2E]/30 focus:border-gold"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0C1914] border text-[#0D1F18] dark:text-[#F4F2EB] font-medium caret-[#146346] dark:caret-[#C8FF2E] placeholder:text-[#52665D] dark:placeholder:text-[#8BA096] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition-colors ${
                        errors.email
                          ? "border-red-400"
                          : "border-[#0D1F18]/20 dark:border-[#C8FF2E]/30 focus:border-gold"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Web App, Mobile App, or AI Integration"
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0C1914] border text-[#0D1F18] dark:text-[#F4F2EB] font-medium caret-[#146346] dark:caret-[#C8FF2E] placeholder:text-[#52665D] dark:placeholder:text-[#8BA096] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition-colors ${
                      errors.subject
                        ? "border-red-400"
                        : "border-[#0D1F18]/20 dark:border-[#C8FF2E]/30 focus:border-gold"
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project requirements, timeline, or goals..."
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0C1914] border text-[#0D1F18] dark:text-[#F4F2EB] font-medium caret-[#146346] dark:caret-[#C8FF2E] placeholder:text-[#52665D] dark:placeholder:text-[#8BA096] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition-colors resize-none ${
                      errors.message
                        ? "border-red-400"
                        : "border-[#0D1F18]/20 dark:border-[#C8FF2E]/30 focus:border-gold"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="SEND"
                  className="group px-7 py-3.5 rounded-full font-semibold text-sm bg-lime text-[#08100D] shadow-gold hover:brightness-105 transition-all inline-flex items-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <SlideSwapText>Send Message</SlideSwapText>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
