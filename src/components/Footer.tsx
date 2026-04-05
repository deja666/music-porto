export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { name: "Home", href: "#home" },
      { name: "About", href: "#about" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Services", href: "#services" },
    ],
    services: [
      { name: "Music Production", href: "#services" },
      { name: "Mixing & Mastering", href: "#services" },
      { name: "Sound Design", href: "#services" },
      { name: "Session Work", href: "#services" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
    ],
  };

  return (
    <footer className="border-t border-card-border py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-sm bg-foreground flex items-center justify-center">
                <svg
                  className="w-3.5 h-3.5 text-background"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
              </div>
              <span className="text-base font-bold text-foreground tracking-tight">
                SoundWave
              </span>
            </a>
            <p className="text-muted text-sm leading-relaxed">
              Professional music production and sound design. Crafting sonic
              experiences that move souls.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted hover:text-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted hover:text-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted hover:text-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">
            &copy; {currentYear} SoundWave Studio. All rights reserved.
          </p>
          <a
            href="https://soundcloud.com/dolbietruesound"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-foreground text-xs transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.1-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.172 1.308c.013.06.045.094.104.094.057 0 .09-.037.104-.094l.2-1.308-.2-1.332c-.014-.06-.047-.094-.104-.094m1.8-1.401c-.063 0-.105.043-.112.104l-.217 2.73.217 2.648c.007.06.049.104.112.104.061 0 .104-.044.112-.104l.246-2.648-.246-2.73c-.008-.06-.051-.104-.112-.104m.899-.297c-.073 0-.12.048-.127.12l-.2 3.027.2 2.928c.008.074.054.12.127.12.072 0 .119-.046.127-.12l.225-2.928-.225-3.027c-.008-.072-.055-.12-.127-.12m.9-.234c-.083 0-.135.06-.142.14l-.188 3.26.188 3.123c.007.083.059.14.142.14.081 0 .134-.057.141-.14l.212-3.123-.212-3.26c-.007-.08-.06-.14-.141-.14m.9-.048c-.094 0-.15.068-.157.157l-.172 3.307.172 3.186c.007.09.063.157.157.157.092 0 .15-.067.156-.157l.195-3.186-.195-3.307c-.006-.09-.064-.157-.156-.157m.9-.09c-.104 0-.164.075-.172.172l-.156 3.398.156 3.247c.008.1.068.172.172.172.102 0 .164-.072.171-.172l.18-3.247-.18-3.398c-.007-.097-.069-.172-.171-.172m.9.135c-.113 0-.18.083-.187.187l-.14 3.263.14 3.308c.007.104.074.187.187.187.111 0 .18-.083.186-.187l.16-3.308-.16-3.263c-.006-.104-.075-.187-.186-.187m4.657-1.542c-.397 0-.767.062-1.104.176-.224-1.506-1.516-2.658-3.087-2.658-.572 0-1.106.156-1.568.418-.107.06-.134.09-.134.172v7.374c0 .104.082.187.18.187h5.713c1.12 0 2.034-.914 2.034-2.034 0-1.12-.914-2.034-2.034-2.034" />
            </svg>
            soundcloud.com/dolbietruesound
          </a>
        </div>
      </div>
    </footer>
  );
}
