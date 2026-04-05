"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 border-t border-card-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left Side - Info */}
          <div className="lg:col-span-2">
            <span className="text-accent font-medium text-xs uppercase tracking-[0.2em]">
              Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6 tracking-tight leading-tight">
              Let&apos;s Create Together
            </h2>
            <p className="text-muted text-base leading-relaxed mb-10">
              Have a project in mind? Whether it&apos;s a full production, mixing
              session, or sound design work &mdash; I&apos;d love to hear about it.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-sm bg-surface border border-card-border flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-foreground"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-0.5">
                    Email
                  </div>
                  <div className="text-foreground text-sm">
                    hello@soundwavestudio.com
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-sm bg-surface border border-card-border flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-foreground"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-0.5">
                    Location
                  </div>
                  <div className="text-foreground text-sm">
                    Los Angeles, CA
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <div className="text-xs text-muted uppercase tracking-[0.15em] mb-4">
                Follow
              </div>
              <div className="flex gap-2">
                {[
                  {
                    name: "Instagram",
                    icon: (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    ),
                  },
                  {
                    name: "Twitter / X",
                    icon: (
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    ),
                  },
                  {
                    name: "YouTube",
                    icon: (
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    ),
                  },
                  {
                    name: "SoundCloud",
                    icon: (
                      <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.1-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.172 1.308c.013.06.045.094.104.094.057 0 .09-.037.104-.094l.2-1.308-.2-1.332c-.014-.06-.047-.094-.104-.094m1.8-1.401c-.063 0-.105.043-.112.104l-.217 2.73.217 2.648c.007.06.049.104.112.104.061 0 .104-.044.112-.104l.246-2.648-.246-2.73c-.008-.06-.051-.104-.112-.104m.899-.297c-.073 0-.12.048-.127.12l-.2 3.027.2 2.928c.008.074.054.12.127.12.072 0 .119-.046.127-.12l.225-2.928-.225-3.027c-.008-.072-.055-.12-.127-.12m.9-.234c-.083 0-.135.06-.142.14l-.188 3.26.188 3.123c.007.083.059.14.142.14.081 0 .134-.057.141-.14l.212-3.123-.212-3.26c-.007-.08-.06-.14-.141-.14m.9-.048c-.094 0-.15.068-.157.157l-.172 3.307.172 3.186c.007.09.063.157.157.157.092 0 .15-.067.156-.157l.195-3.186-.195-3.307c-.006-.09-.064-.157-.156-.157m.9-.09c-.104 0-.164.075-.172.172l-.156 3.398.156 3.247c.008.1.068.172.172.172.102 0 .164-.072.171-.172l.18-3.247-.18-3.398c-.007-.097-.069-.172-.171-.172m.9.135c-.113 0-.18.083-.187.187l-.14 3.263.14 3.308c.007.104.074.187.187.187.111 0 .18-.083.186-.187l.16-3.308-.16-3.263c-.006-.104-.075-.187-.186-.187m4.657-1.542c-.397 0-.767.062-1.104.176-.224-1.506-1.516-2.658-3.087-2.658-.572 0-1.106.156-1.568.418-.107.06-.134.09-.134.172v7.374c0 .104.082.187.18.187h5.713c1.12 0 2.034-.914 2.034-2.034 0-1.12-.914-2.034-2.034-2.034" />
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={
                      social.name === "SoundCloud"
                        ? "https://soundcloud.com/dolbietruesound"
                        : "#"
                    }
                    target={social.name === "SoundCloud" ? "_blank" : undefined}
                    rel={
                      social.name === "SoundCloud"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={social.name}
                    className="w-9 h-9 rounded-sm border border-card-border bg-surface flex items-center justify-center text-muted hover:text-foreground hover:border-foreground/20 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      {social.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-muted uppercase tracking-wider mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm border border-card-border bg-background text-foreground placeholder-muted focus:outline-none focus:border-foreground/30 transition-colors text-sm"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-muted uppercase tracking-wider mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm border border-card-border bg-background text-foreground placeholder-muted focus:outline-none focus:border-foreground/30 transition-colors text-sm"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-muted uppercase tracking-wider mb-2"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-sm border border-card-border bg-background text-foreground focus:outline-none focus:border-foreground/30 transition-colors text-sm"
                >
                  <option value="" className="bg-background">
                    Select a service
                  </option>
                  <option value="production" className="bg-background">
                    Music Production
                  </option>
                  <option value="mixing" className="bg-background">
                    Mixing & Mastering
                  </option>
                  <option value="sound-design" className="bg-background">
                    Sound Design
                  </option>
                  <option value="session" className="bg-background">
                    Session Work
                  </option>
                  <option value="other" className="bg-background">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-muted uppercase tracking-wider mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-sm border border-card-border bg-background text-foreground placeholder-muted focus:outline-none focus:border-foreground/30 transition-colors resize-none text-sm"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-accent rounded-sm text-white font-semibold hover:bg-accent-hover transition-colors text-sm"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
