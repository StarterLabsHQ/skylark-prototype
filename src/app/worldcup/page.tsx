"use client";

import Navbar from "@/components/Navbar";
import PlaceImage from "@/components/PlaceImage";
import {
  Trophy,
  Utensils,
  Camera,
  Target,
  ChevronRight,
  Zap,
  MapPin,
  Crown,
  Navigation,
  Clock,
} from "lucide-react";

const matchDayActivations = [
  {
    venue: "Fado Irish Pub",
    title: "Match Day Special",
    neighborhood: "Buckhead",
    reward: "Free Pint",
    tasks: 2,
    image:
      "/images/monday-night.jpg",
    live: true,
  },
  {
    venue: "Brewhouse Watch Party",
    title: "Game Day Gathering",
    neighborhood: "Decatur",
    reward: "20% Off",
    tasks: 3,
    image:
      "/images/soccer-fans.jpg",
    live: true,
  },
  {
    venue: "Midtown Fan Zone",
    title: "Scavenger Hunt",
    neighborhood: "Midtown",
    reward: "Win a Jersey",
    tasks: 5,
    image:
      "/images/stadium.jpg",
    live: false,
  },
  {
    venue: "Ponce Predict & Win",
    title: "Score Predictor",
    neighborhood: "O4W",
    reward: "Points x3",
    tasks: 1,
    image:
      "/images/ponce-city.jpg",
    live: false,
  },
];

const cityWideChallenges = [
  {
    icon: Trophy,
    title: "World Cup Explorer",
    desc: "Visit 5 watch parties across the city",
    pts: 500,
  },
  {
    icon: Utensils,
    title: "Global Foodie",
    desc: "Try food from 4 competing nations",
    pts: 300,
  },
  {
    icon: Camera,
    title: "Best Fan Photo",
    desc: "Upload your best game-day shot",
    pts: 200,
  },
  {
    icon: Target,
    title: "Oracle",
    desc: "Predict 3 match scores correctly",
    pts: 400,
  },
];

const leaderboard = [
  { name: "@marcus", pts: 4500, initials: "MA", color: "bg-gold" },
  { name: "@devonte", pts: 3890, initials: "DV", color: "bg-emerald" },
  { name: "@sarah", pts: 3456, initials: "SA", color: "bg-atl-red" },
  { name: "@nina", pts: 2100, initials: "NI", color: "bg-navy-light" },
  { name: "@kai", pts: 1890, initials: "KA", color: "bg-gold-dark" },
];

const filterPills = [
  { label: "Watch Parties", count: 23 },
  { label: "Restaurant Deals", count: 45 },
  { label: "Fan Experiences", count: 12 },
  { label: "Sponsor Activations", count: 8 },
];

const fanZoneVenues = [
  { name: "Centennial Olympic Park", type: "Main Fan Zone", distance: "0.3 mi" },
  { name: "Piedmont Park", type: "Watch Party Hub", distance: "1.2 mi" },
  { name: "Atlantic Station", type: "Family Zone", distance: "2.1 mi" },
  { name: "Ponce City Market", type: "Food & Culture", distance: "1.8 mi" },
  { name: "The Battery Atlanta", type: "Sports Bar District", distance: "8.4 mi" },
  { name: "Krog Street Market", type: "Local Eats", distance: "2.3 mi" },
];

const matches = [
  {
    teamA: "USA",
    flagA: "\u{1F1FA}\u{1F1F8}",
    teamB: "Wales",
    flagB: "\u{1F3F4}\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}",
    date: "June 12",
    time: "3:00 PM",
    venue: "Mercedes-Benz Stadium",
    activations: 8,
    accent: "border-l-atl-red",
  },
  {
    teamA: "Brazil",
    flagA: "\u{1F1E7}\u{1F1F7}",
    teamB: "Germany",
    flagB: "\u{1F1E9}\u{1F1EA}",
    date: "June 15",
    time: "7:00 PM",
    venue: "Mercedes-Benz Stadium",
    activations: 12,
    accent: "border-l-gold",
  },
  {
    teamA: "France",
    flagA: "\u{1F1EB}\u{1F1F7}",
    teamB: "Argentina",
    flagB: "\u{1F1E6}\u{1F1F7}",
    date: "June 18",
    time: "3:00 PM",
    venue: "Mercedes-Benz Stadium",
    activations: 15,
    accent: "border-l-emerald",
  },
];

const sponsors = [
  "Coca-Cola",
  "Nike",
  "Adidas",
  "Delta Air Lines",
  "Mercedes-Benz",
  "Atlanta United",
];

export default function WorldCupPage() {
  return (
    <div className="min-h-screen bg-warm-gray">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <PlaceImage
          src="/images/wc-hero.jpg"
          alt="Football stadium atmosphere"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/60" />
        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat",
            backgroundSize: "128px 128px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-black text-white"
              style={{
                letterSpacing: "-0.02em",
                textShadow: "0 2px 40px rgba(0,0,0,0.3)",
              }}
            >
              WORLD CUP
              <br />
              <span
                className="text-gold"
                style={{ letterSpacing: "0.06em" }}
              >
                &times;
              </span>{" "}
              ATLANTA
            </h1>
            <p
              className="mt-5 text-xl sm:text-2xl font-light text-gold/90 italic"
              style={{ letterSpacing: "0.04em" }}
            >
              The city is the stadium.
            </p>
            <p
              className="mt-2 text-white/50 text-sm font-medium uppercase"
              style={{ letterSpacing: "0.2em" }}
            >
              Explore &middot; Engage &middot; Earn
            </p>

            {/* Live score ticker - frosted glass */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/15 shadow-lg shadow-black/10">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-atl-red opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-atl-red" />
                </span>
                <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                  Live
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-white font-bold text-lg">
                    {"\u{1F1FA}\u{1F1F8}"} USA
                  </span>
                  <span className="text-gold font-black text-xl px-2">
                    2 - 1
                  </span>
                  <span className="text-white font-bold text-lg">
                    WAL {"\u{1F3F4}\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}"}
                  </span>
                </div>
                <span className="text-white/40 text-xs ml-1">67&apos;</span>
              </div>
              <span className="text-white/40 text-sm">
                Next: {"\u{1F1E7}\u{1F1F7}"} BRA vs GER {"\u{1F1E9}\u{1F1EA}"} &mdash; Tomorrow 3 PM
              </span>
            </div>

            <button className="mt-10 px-10 py-4 bg-gold hover:bg-gold-dark text-white font-semibold rounded-full transition-all text-lg inline-flex items-center gap-2.5 shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5">
              <Zap className="h-5 w-5" />
              Start Exploring
            </button>
          </div>
        </div>
      </section>

      {/* Today's Match-Day Activations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-navy">
            Today&apos;s Match-Day Activations
          </h2>
          <a
            href="/discover"
            className="text-gold-dark text-sm font-medium hover:underline inline-flex items-center gap-1"
          >
            View All
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {matchDayActivations.map((a) => (
            <a
              key={a.venue}
              href="/activation"
              className="relative bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-warm-gray-dark/30 group cursor-pointer hover:-translate-y-1 block"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <PlaceImage
                  src={a.image}
                  alt={a.venue}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-atl-red text-white rounded-full">
                    World Cup
                  </span>
                  {a.live && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/20">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald" />
                      </span>
                      Live
                    </span>
                  )}
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-navy text-sm group-hover:text-gold-dark transition-colors">
                  {a.venue}
                </h3>
                <p className="text-text-secondary text-sm mt-0.5">
                  {a.title}
                </p>
                <div className="flex items-center gap-1 text-text-muted text-xs mt-2">
                  <MapPin className="h-3 w-3" />
                  {a.neighborhood}
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-warm-gray">
                  <span className="text-gold-dark font-semibold text-sm">
                    {a.reward}
                  </span>
                  <span className="text-text-muted text-xs">
                    {a.tasks} task{a.tasks > 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Fan Zone Map */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-navy">Fan Zone Map</h2>
            <p className="text-text-secondary text-sm mt-1">
              Official watch party and activation locations across Atlanta
            </p>
          </div>
          <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gold-dark border border-gold/30 rounded-full hover:bg-gold/5 transition-colors">
            <Navigation className="h-4 w-4" />
            Open Full Map
          </button>
        </div>
        <div className="relative rounded-2xl overflow-hidden border border-warm-gray-dark/50">
          {/* Map-like background pattern */}
          <div
            className="absolute inset-0 bg-warm-gray-dark"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(156,163,175,0.15) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(156,163,175,0.15) 1px, transparent 1px),
                radial-gradient(circle at 30% 40%, rgba(212,168,67,0.08) 0%, transparent 50%),
                radial-gradient(circle at 70% 60%, rgba(212,168,67,0.05) 0%, transparent 40%)
              `,
              backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
            }}
          />
          {/* Stylized road lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-10"
            viewBox="0 0 800 400"
            preserveAspectRatio="none"
          >
            <path
              d="M0,200 C200,150 300,250 400,200 C500,150 600,250 800,180"
              stroke="#9CA3AF"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M0,300 C150,280 250,320 400,290 C550,260 650,310 800,280"
              stroke="#9CA3AF"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M200,0 C220,100 180,200 210,400"
              stroke="#9CA3AF"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M550,0 C530,80 560,200 540,400"
              stroke="#9CA3AF"
              strokeWidth="1"
              fill="none"
            />
          </svg>

          {/* Venue grid */}
          <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3 p-5">
            {fanZoneVenues.map((v) => (
              <div
                key={v.name}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-warm-gray-dark/30 hover:bg-white hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-8 w-8 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-4 w-4 text-gold-dark" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-navy text-sm truncate group-hover:text-gold-dark transition-colors">
                      {v.name}
                    </h4>
                    <p className="text-text-muted text-xs mt-0.5">{v.type}</p>
                    <p className="text-text-secondary text-xs font-medium mt-1">
                      {v.distance}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive map CTA overlay at bottom */}
          <div className="relative border-t border-warm-gray-dark/30 bg-white/60 backdrop-blur-sm px-5 py-3 flex items-center justify-between">
            <p className="text-text-secondary text-sm">
              <span className="font-semibold text-navy">88 venues</span> across
              12 neighborhoods
            </p>
            <button className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gold-dark border border-gold/30 rounded-full hover:bg-gold/5 transition-colors">
              <Navigation className="h-3 w-3" />
              Open Map
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mt-5">
          {filterPills.map((p) => (
            <button
              key={p.label}
              className="px-4 py-2 text-sm font-medium bg-white text-text-secondary rounded-full border border-warm-gray-dark/50 hover:border-gold hover:text-gold-dark transition-colors"
            >
              {p.label}{" "}
              <span className="text-text-muted ml-1">({p.count})</span>
            </button>
          ))}
        </div>
      </section>

      {/* City-Wide Challenges */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold text-navy mb-8">
          City-Wide Challenges
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cityWideChallenges.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.title}
                href="/activation"
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all duration-300 border border-warm-gray-dark/30 cursor-pointer group hover:-translate-y-1 block"
              >
                <div className="h-14 w-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                  <Icon className="h-7 w-7 text-gold-dark" />
                </div>
                <h3 className="font-bold text-navy text-base">
                  {c.title}
                </h3>
                <p className="text-text-secondary text-sm mt-1.5 leading-relaxed">
                  {c.desc}
                </p>
                <span className="inline-flex mt-5 px-3.5 py-1.5 text-sm font-semibold bg-gold/10 text-gold-dark rounded-full">
                  {c.pts} pts
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Leaderboard */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-navy">
            World Cup Leaderboard
          </h2>
          <a
            href="/discover"
            className="text-gold-dark text-sm font-medium hover:underline inline-flex items-center gap-1"
          >
            See Full Leaderboard
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
        <div className="bg-white rounded-2xl border border-warm-gray-dark/30 overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-warm-gray">
            {leaderboard.map((u, i) => (
              <div
                key={u.name}
                className={`flex sm:flex-col items-center justify-between sm:justify-center gap-3 px-6 py-6 text-center ${
                  i === 0 ? "bg-gold/5" : ""
                }`}
              >
                <div className="flex items-center gap-3 sm:flex-col sm:gap-2">
                  {/* Rank + Crown */}
                  <div className="relative">
                    {i === 0 && (
                      <Crown className="h-4 w-4 text-gold absolute -top-4 left-1/2 -translate-x-1/2" />
                    )}
                    <span
                      className={`text-sm font-bold ${
                        i === 0 ? "text-gold" : "text-text-muted"
                      }`}
                    >
                      #{i + 1}
                    </span>
                  </div>
                  {/* Avatar */}
                  <div
                    className={`h-10 w-10 rounded-full ${u.color} flex items-center justify-center text-white text-xs font-bold ${
                      i === 0
                        ? "ring-2 ring-gold ring-offset-2"
                        : ""
                    }`}
                  >
                    {u.initials}
                  </div>
                  <span
                    className={`font-semibold text-sm ${
                      i === 0 ? "text-gold-dark" : "text-navy"
                    }`}
                  >
                    {u.name}
                  </span>
                </div>
                <span
                  className={`text-sm font-medium ${
                    i === 0 ? "text-gold-dark" : "text-text-secondary"
                  }`}
                >
                  {u.pts.toLocaleString()} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Match Schedule */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold text-navy mb-8">
          Upcoming Matches in Atlanta
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {matches.map((m) => (
            <div
              key={`${m.teamA}${m.teamB}`}
              className={`bg-white rounded-2xl p-6 border border-warm-gray-dark/30 hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1 border-l-4 ${m.accent}`}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{m.flagA}</span>
                  <span className="font-bold text-navy">{m.teamA}</span>
                </div>
                <span className="text-text-muted text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-warm-gray rounded-full">
                  vs
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-navy">{m.teamB}</span>
                  <span className="text-2xl">{m.flagB}</span>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-text-secondary">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-text-muted" />
                  <span>
                    {m.date} &middot; {m.time}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-text-muted" />
                  <span>{m.venue}</span>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-warm-gray flex items-center justify-between">
                <span className="text-gold-dark font-semibold text-sm">
                  {m.activations} activations
                </span>
                <ChevronRight className="h-4 w-4 text-text-muted" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sponsors */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 pb-20">
        <h2
          className="text-sm font-bold text-text-muted mb-8 text-center uppercase"
          style={{ letterSpacing: "0.15em" }}
        >
          Sponsors &amp; Partners
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {sponsors.map((name) => (
            <div
              key={name}
              className="h-14 rounded-full bg-warm-gray-dark/60 flex items-center justify-center px-4"
            >
              <span className="text-text-secondary text-sm font-semibold truncate">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
