const collaborators = [
  "Sony Music",
  "Universal Records",
  "Warner Bros",
  "Atlantic Records",
  "Capitol Records",
  "Republic Records",
  "Interscope",
  "Def Jam",
  "Columbia Records",
  "RCA Records",
  "EMI Records",
  "Island Records",
];

export default function CreditsSection() {
  return (
    <section id="credits" className="py-24 sm:py-32 px-6 overflow-hidden border-t border-card-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-accent font-medium text-xs uppercase tracking-[0.2em]">
            Credits
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-4 tracking-tight">
            Trusted By The Best
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Proud to have collaborated with world-renowned labels and artists.
          </p>
        </div>

        {/* Marquee Row */}
        <div className="relative mb-px">
          <div className="flex animate-marquee">
            {[...collaborators, ...collaborators].map((name, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-3 px-6 py-5 flex items-center justify-center min-w-[180px]"
              >
                <span className="text-base font-medium text-muted/60 whitespace-nowrap tracking-wide">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Notable Projects */}
        <div className="mt-24 grid md:grid-cols-3 gap-px bg-card-border border border-card-border">
          {[
            {
              project: "Album of the Year Nominee",
              year: "2024",
              description:
                "Produced and mixed 8 tracks on the nominated album, working closely with the artist to achieve their signature sound.",
            },
            {
              project: "Film Score: &ldquo;Echoes&rdquo;",
              year: "2023",
              description:
                "Composed the original soundtrack for the award-winning indie film, blending orchestral and electronic elements.",
            },
            {
              project: "Global Brand Campaign",
              year: "2023",
              description:
                "Created original music for a major automotive brand&apos;s worldwide advertising campaign reaching 100M+ viewers.",
            },
          ].map((item) => (
            <div
              key={item.project}
              className="p-8 bg-background"
            >
              <span className="text-xs text-accent font-medium tracking-[0.15em]">
                {item.year}
              </span>
              <h3 className="text-lg font-bold mt-3 mb-3 tracking-tight">{item.project}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
