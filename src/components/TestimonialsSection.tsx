const testimonials = [
  {
    quote:
      "Working with Alex was an absolute game-changer. He took our sound to a whole new level and delivered beyond our expectations.",
    name: "Sarah Chen",
    role: "Lead Vocalist, Luna Nova",
    avatar: "SC",
  },
  {
    quote:
      "His ear for detail is unmatched. Every mix he delivers is radio-ready straight out of the box. A true professional.",
    name: "Marcus Johnson",
    role: "A&R, Sony Music",
    avatar: "MJ",
  },
  {
    quote:
      "The sound design work for our game was phenomenal. Alex created immersive audio that elevated the entire player experience.",
    name: "David Park",
    role: "Creative Director, Neon Studios",
    avatar: "DP",
  },
  {
    quote:
      "I&apos;ve worked with many producers, but Alex brings a unique creative vision that&apos;s truly one of a kind.",
    name: "Jasmine Williams",
    role: "Independent Artist",
    avatar: "JW",
  },
  {
    quote:
      "From concept to final master, the process was seamless. Alex understands what artists need and delivers it flawlessly.",
    name: "Tom Rivera",
    role: "Manager, The Voltage",
    avatar: "TR",
  },
  {
    quote:
      "Our film wouldn&apos;t have been the same without Alex&apos;s incredible score. He captured the emotion perfectly.",
    name: "Emily Zhang",
    role: "Film Director",
    avatar: "EZ",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 px-6 border-t border-card-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-accent font-medium text-xs uppercase tracking-[0.2em]">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-4 tracking-tight">
            What People Say
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Kind words from artists, labels, and collaborators I&apos;ve had the
            pleasure of working with.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-card-border border border-card-border">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-8 bg-background"
            >
              <p className="text-muted leading-relaxed text-sm mb-8">
                {testimonial.quote}
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-card-border">
                <div className="w-9 h-9 rounded-sm bg-surface flex items-center justify-center text-foreground text-xs font-semibold tracking-wide">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
