export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/[0.015] rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-card-border bg-card-bg/50 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm text-muted">Available for Projects</span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up tracking-tight">
          <span className="block">Crafting Sonic</span>
          <span className="block text-foreground">Experiences</span>
        </h1>

        <p className="text-xl sm:text-2xl text-muted mb-4 animate-fade-in-up font-light tracking-wide">
          Producer &middot; Sound Designer &middot; Composer
        </p>

        <p className="text-base text-muted/70 max-w-2xl mx-auto mb-12 animate-fade-in-up leading-relaxed">
          Transforming ideas into immersive soundscapes. With over a decade of
          experience in music production, I bring your creative vision to life.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
          <a
            href="#portfolio"
            className="group px-8 py-4 bg-accent rounded-full text-white font-semibold hover:bg-accent-hover transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Listen to My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-card-border rounded-full text-foreground font-semibold hover:bg-card-bg transition-colors"
          >
            Get in Touch
          </a>
        </div>

        {/* Stats Mini Bar */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up">
          <div className="border-r border-card-border">
            <div className="text-3xl sm:text-4xl font-bold text-foreground">
              150+
            </div>
            <div className="text-sm text-muted mt-1">Tracks Produced</div>
          </div>
          <div className="border-r border-card-border">
            <div className="text-3xl sm:text-4xl font-bold text-foreground">
              12+
            </div>
            <div className="text-sm text-muted mt-1">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-foreground">
              50+
            </div>
            <div className="text-sm text-muted mt-1">Artists Served</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-5 h-5 text-muted"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
