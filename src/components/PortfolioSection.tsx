"use client";

import { useState } from "react";

// ============================================================
// EDIT YOUR SOUNDCLOUD TRACKS HERE
// Replace the URLs with your actual SoundCloud track URLs.
// You can get each track URL from:
// https://soundcloud.com/dolbietruesound/YOUR-TRACK-SLUG
// ============================================================
const tracks = [
  {
    url: "https://soundcloud.com/dolbietruesound/kunto-aji-mercusuar-dolbie-1",
    title: "Track One",
    genre: "Electronic",
  },
  {
    url: "https://soundcloud.com/dolbietruesound/track-two",
    title: "Track Two",
    genre: "Hip-Hop",
  },
  {
    url: "https://soundcloud.com/dolbietruesound/track-three",
    title: "Track Three",
    genre: "R&B",
  },
  {
    url: "https://soundcloud.com/dolbietruesound/track-four",
    title: "Track Four",
    genre: "Pop",
  },
  {
    url: "https://soundcloud.com/dolbietruesound/track-five",
    title: "Track Five",
    genre: "Electronic",
  },
  {
    url: "https://soundcloud.com/dolbietruesound/track-six",
    title: "Track Six",
    genre: "Hip-Hop",
  },
];

const genres = ["All", ...Array.from(new Set(tracks.map((t) => t.genre)))];

function SoundCloudEmbed({ url }: { url: string }) {
  const encodedUrl = encodeURIComponent(url);
  const embedSrc = `https://w.soundcloud.com/player/?url=${encodedUrl}&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=true`;

  return (
    <iframe
      width="100%"
      height="166"
      scrolling="no"
      frameBorder="no"
      allow="autoplay"
      src={embedSrc}
      className="w-full"
      loading="lazy"
    />
  );
}

export default function PortfolioSection() {
  const [activeGenre, setActiveGenre] = useState("All");

  const filteredTracks =
    activeGenre === "All"
      ? tracks
      : tracks.filter((track) => track.genre === activeGenre);

  return (
    <section
      id="portfolio"
      className="py-24 sm:py-32 px-6 border-t border-card-border"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-accent font-medium text-xs uppercase tracking-[0.2em]">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-4 tracking-tight">
            Featured Tracks
          </h2>
          <p className="text-muted text-base leading-relaxed">
            A curated selection of my recent productions. Listen directly from
            SoundCloud.
          </p>
        </div>

        {/* Genre Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                activeGenre === genre
                  ? "bg-foreground text-background"
                  : "border border-card-border text-muted hover:text-foreground hover:bg-card-bg"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Tracks Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-card-border border border-card-border">
          {filteredTracks.map((track) => (
            <div key={track.url} className="bg-background group">
              <SoundCloudEmbed url={track.url} />
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground text-sm tracking-tight">
                    {track.title}
                  </h3>
                  <p className="text-xs text-muted mt-0.5">dolbietruesound</p>
                </div>
                <span className="px-2.5 py-1 rounded-sm border border-card-border text-[10px] text-muted uppercase tracking-[0.1em]">
                  {track.genre}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View on SoundCloud Link */}
        <div className="mt-10 text-center">
          <a
            href="https://soundcloud.com/dolbietruesound"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-medium text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.1-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.172 1.308c.013.06.045.094.104.094.057 0 .09-.037.104-.094l.2-1.308-.2-1.332c-.014-.06-.047-.094-.104-.094m1.8-1.401c-.063 0-.105.043-.112.104l-.217 2.73.217 2.648c.007.06.049.104.112.104.061 0 .104-.044.112-.104l.246-2.648-.246-2.73c-.008-.06-.051-.104-.112-.104m.899-.297c-.073 0-.12.048-.127.12l-.2 3.027.2 2.928c.008.074.054.12.127.12.072 0 .119-.046.127-.12l.225-2.928-.225-3.027c-.008-.072-.055-.12-.127-.12m.9-.234c-.083 0-.135.06-.142.14l-.188 3.26.188 3.123c.007.083.059.14.142.14.081 0 .134-.057.141-.14l.212-3.123-.212-3.26c-.007-.08-.06-.14-.141-.14m.9-.048c-.094 0-.15.068-.157.157l-.172 3.307.172 3.186c.007.09.063.157.157.157.092 0 .15-.067.156-.157l.195-3.186-.195-3.307c-.006-.09-.064-.157-.156-.157m.9-.09c-.104 0-.164.075-.172.172l-.156 3.398.156 3.247c.008.1.068.172.172.172.102 0 .164-.072.171-.172l.18-3.247-.18-3.398c-.007-.097-.069-.172-.171-.172m.9.135c-.113 0-.18.083-.187.187l-.14 3.263.14 3.308c.007.104.074.187.187.187.111 0 .18-.083.186-.187l.16-3.308-.16-3.263c-.006-.104-.075-.187-.186-.187m4.657-1.542c-.397 0-.767.062-1.104.176-.224-1.506-1.516-2.658-3.087-2.658-.572 0-1.106.156-1.568.418-.107.06-.134.09-.134.172v7.374c0 .104.082.187.18.187h5.713c1.12 0 2.034-.914 2.034-2.034 0-1.12-.914-2.034-2.034-2.034" />
            </svg>
            View All Tracks on SoundCloud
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
      </div>
    </section>
  );
}
