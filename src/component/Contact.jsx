"use client";

import emailjs from "@emailjs/browser";
import { motion, useInView } from "framer-motion";
import { Loader2, Mail, MapPin, Phone, Send, MessageSquare } from "lucide-react";
import { FaDiscord, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { usePortfolio } from "../context/PortfolioContext";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, threshold: 0.15 });

  const { portfolioData } = usePortfolio();
  const contact = portfolioData.contact || {};
  const social = portfolioData.social || {};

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
      newErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const serviceId = "service_e9iqelg";
      const templateId = "template_ecf26bv";
      const publicKey = "_FMPfnej307GndFRC";

      const enhancedMessage = `Subject: ${formData.subject}\n\n${formData.message}`;
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: enhancedMessage,
        reply_to: formData.email,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      toast.success("Message sent successfully! I will get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Failed to send email:", error);
      toast.error("Failed to send message. Please try emailing directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={containerRef} className="relative py-28 overflow-hidden" id="contact">
      <ToastContainer position="top-right" theme="dark" />

      <div className="container relative z-10 px-4 sm:px-6 md:px-8 mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center max-w-2xl mx-auto space-y-3"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">Together</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-full mx-auto mt-2" />
          <p className="text-gray-300 text-sm md:text-base pt-2">
            Have a project in mind, an opportunity, or just want to connect? Reach out below.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          className="max-w-5xl mx-auto rounded-3xl bg-[#0b101e]/80 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden"
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Direct Info & Socials (5 cols) */}
            <div className="lg:col-span-5 p-8 md:p-10 bg-gradient-to-br from-white/[0.02] to-transparent border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Contact Information
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">
                    Feel free to reach out directly through any of these channels.
                  </p>
                </div>

                <div className="space-y-5 pt-1">
                  {contact.email && (
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform shadow-md">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">Email</p>
                        <a href={`mailto:${contact.email}`} className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                          {contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.phone && (
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform shadow-md">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">Phone</p>
                        <a href={`tel:${contact.phone}`} className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.location && (
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-md">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">Location</p>
                        <p className="text-sm font-semibold text-white">
                          {contact.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  Social Channels
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
                    { icon: FaGithub, href: social.github, label: "GitHub" },
                    { icon: FaXTwitter, href: social.twitter, label: "X" },
                    { icon: FaInstagram, href: social.instagram, label: "Instagram" },
                    { icon: FaDiscord, href: social.discord, label: "Discord" },
                    { icon: FaFacebook, href: social.facebook, label: "Facebook" },
                  ].filter(i => i.href).map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 hover:border-indigo-400 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Clean Contact Form (7 cols) */}
            <div className="lg:col-span-7 p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-300">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-white placeholder-gray-500 text-sm focus:outline-none transition-colors ${
                        errors.name ? "border-red-500" : "border-white/10 focus:border-indigo-400 focus:bg-white/[0.05]"
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-300">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-white placeholder-gray-500 text-sm focus:outline-none transition-colors ${
                        errors.email ? "border-red-500" : "border-white/10 focus:border-indigo-400 focus:bg-white/[0.05]"
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-300">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Opportunity"
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-white placeholder-gray-500 text-sm focus:outline-none transition-colors ${
                      errors.subject ? "border-red-500" : "border-white/10 focus:border-indigo-400 focus:bg-white/[0.05]"
                    }`}
                  />
                  {errors.subject && <p className="text-xs text-red-400">{errors.subject}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-300">Message</label>
                  <textarea
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, timeline, or idea..."
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-white placeholder-gray-500 text-sm focus:outline-none transition-colors resize-none ${
                      errors.message ? "border-red-500" : "border-white/10 focus:border-indigo-400 focus:bg-white/[0.05]"
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-600 hover:opacity-95 shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Send Message</span>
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
