const stats = [
  { value: "150+", label: "Tracks Produced" },
  { value: "12+", label: "Years in Industry" },
  { value: "50+", label: "Artists Collaborated" },
  { value: "5M+", label: "Total Streams" },
];

const achievements = [
  "Grammy Nominated Producer 2024",
  "Billboard Top 10 Chart Entry",
  "Platinum Certified Production",
  "Featured in Rolling Stone",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-square rounded-sm overflow-hidden bg-surface border border-card-border">
              <div className="w-full h-full flex items-center justify-center">
                <svg
                  className="w-32 h-32 text-muted/40"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-accent font-medium text-xs uppercase tracking-[0.2em]">
              About Me
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6 tracking-tight leading-tight">
              Turning Dreams into Sound
            </h2>

            <div className="space-y-5 text-muted text-base leading-relaxed">
              <p>
                I&apos;m Alex Rivera, a music producer and sound designer based
                in Los Angeles. With over 12 years in the industry, I&apos;ve
                had the privilege of working with talented artists across genres
                from pop to hip-hop, electronic to orchestral.
              </p>
              <p>
                My journey started in a small home studio, fueled by passion and
                a relentless curiosity for sound. Today, I work from state-of-the-art
                facilities, but the core philosophy remains the same: every
                project deserves unwavering dedication and creative excellence.
              </p>
              <p>
                Whether it&apos;s crafting a radio-ready hit, designing immersive
                soundscapes for film, or mixing your next release to
                perfection &mdash; I bring the same level of obsession with quality to
                every session.
              </p>
            </div>

            {/* Achievements */}
            <div className="mt-8 flex flex-wrap gap-2">
              {achievements.map((achievement) => (
                <span
                  key={achievement}
                  className="px-3 py-1.5 rounded-sm border border-card-border bg-card-bg text-xs text-muted tracking-wide"
                >
                  {achievement}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-card-border border border-card-border">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 bg-background"
            >
              <div className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
                {stat.value}
              </div>
              <div className="text-muted mt-2 text-xs uppercase tracking-[0.15em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
