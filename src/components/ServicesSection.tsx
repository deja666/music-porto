const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
      </svg>
    ),
    title: "Music Production",
    description:
      "Full-scale music production from concept to final master. Arrangement, programming, recording, and mixing to bring your vision to life.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
      </svg>
    ),
    title: "Mixing & Mastering",
    description:
      "Professional mixing and mastering to make your tracks polished, balanced, and ready for release across all platforms.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
      </svg>
    ),
    title: "Sound Design",
    description:
      "Custom sound design for films, games, commercials, and interactive media. Unique sonic textures and atmospheres.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
      </svg>
    ),
    title: "Session Work",
    description:
      "Remote or in-person session work including live instrumentation, vocal production, and collaborative songwriting.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 px-6 border-t border-card-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-accent font-medium text-xs uppercase tracking-[0.2em]">
            Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-4 tracking-tight">
            What I Offer
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Comprehensive music production services tailored to your creative
            needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-card-border border border-card-border">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 bg-background hover:bg-surface transition-colors"
            >
              <div className="w-12 h-12 rounded-sm bg-foreground flex items-center justify-center text-background mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight">{service.title}</h3>
              <p className="text-muted leading-relaxed text-sm">{service.description}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-6 text-accent hover:text-accent-hover font-medium text-sm transition-colors"
              >
                Learn More
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
