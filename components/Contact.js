"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { useInView } from "../hooks/useInView";
import SectionBadge, { SectionHeader } from "./ui/SectionBadge";
import { GlowingButton } from "./ui/GlowingButton";

const contactInfo = [
  {
    icon: FiMail,
    label: "Email",
    value: "prajapatiharsh564@gmail.com",
    link: "mailto:prajapatiharsh564@gmail.com",
  },
  {
    icon: FiPhone,
    label: "Phone / WhatsApp",
    value: "+91 8401509856",
    link: "tel:+918401509856",
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: "Gujarat, India",
    link: null,
  },
];

export default function Contact() {
  const { ref, isInView } = useInView();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const text = encodeURIComponent(
      `*New Contact*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Message:*\n${formData.message}`
    );
    window.open(`https://wa.me/918401509856?text=${text}`, "_blank");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" ref={ref} className="section-pad relative px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          isInView={isInView}
          badge={<SectionBadge icon={FiSend} label="Contact" color="blue" />}
          title="Let's"
          highlight="Connect"
          description="Have a project in mind? Send a message — I reply quickly"
        />

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="space-y-4"
          >
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-2xl p-4 sm:p-5 border border-white/10 flex gap-4"
              >
                <item.icon className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-white/50 mb-1">{item.label}</p>
                  {item.link ? (
                    <a
                      href={item.link}
                      className="text-white hover:text-purple-300 text-sm sm:text-base break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white text-sm sm:text-base">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              {[
                { icon: FiGithub, href: "https://github.com/HarshPrajapati564" },
                {
                  icon: FiLinkedin,
                  href: "https://www.linkedin.com/in/harsh-prajapati-21981723b/",
                },
                { icon: FiMail, href: "mailto:prajapatiharsh564@gmail.com" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass-card border border-white/10 text-white/70 hover:text-white"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-5 sm:p-8 border border-white/10 space-y-4"
          >
            {["name", "email", "message"].map((field) => (
              <div key={field}>
                <label
                  htmlFor={field}
                  className="block text-sm text-white/60 mb-1.5 capitalize"
                >
                  {field}
                </label>
                {field === "message" ? (
                  <textarea
                    id={field}
                    name={field}
                    rows={4}
                    required
                    value={formData[field]}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, [field]: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-purple-500/50 focus:outline-none resize-y min-h-[100px]"
                    placeholder="Your message…"
                  />
                ) : (
                  <input
                    id={field}
                    name={field}
                    type={field === "email" ? "email" : "text"}
                    required
                    value={formData[field]}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, [field]: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-purple-500/50 focus:outline-none"
                    placeholder={field === "name" ? "Your name" : "you@email.com"}
                  />
                )}
              </div>
            ))}
            <GlowingButton type="submit" className="w-full sm:w-auto">
              {isSubmitting ? "Opening WhatsApp…" : "Send via WhatsApp"}
            </GlowingButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
