"use client";

import Navbar from "@/components/Navbar";
import PlaceImage from "@/components/PlaceImage";
import { NovaGreeting } from "@/components/Nova";
import { MapPin, ChevronRight } from "lucide-react";

const nearYouActivations = [
  {
    title: "Jeni's Ice Cream",
    location: "Midtown",
    tasks: 3,
    reward: "Free Scoop",
    people: 67,
    image:
      "/images/jenis.jpg",
  },
  {
    title: "Monday Night Brewing",
    location: "West End",
    tasks: 2,
    reward: "15% Off Tab",
    people: 89,
    image:
      "/images/monday-night.jpg",
  },
  {
    title: "Atlanta BeltLine Walk",
    location: "Eastside Trail",
    tasks: 5,
    reward: "Win $50",
    people: 234,
    image:
      "/images/beltline.jpg",
  },
  {
    title: "Piedmont Park Yoga",
    location: "Midtown",
    tasks: 1,
    reward: "Free Class",
    people: 45,
    image:
      "/images/piedmont-yoga.jpg",
  },
];

const activeChallenges = [
  {
    title: "Krog Street Market Tour",
    done: 3,
    total: 5,
  },
  {
    title: "Ponce City Scavenger Hunt",
    done: 2,
    total: 5,
  },
];

const trending = [
  {
    rank: 1,
    title: "BeltLine Art Walk",
    location: "Eastside Trail",
    people: 234,
  },
  {
    rank: 2,
    title: "Ponce City Rooftop",
    location: "Old Fourth Ward",
    people: 189,
  },
  {
    rank: 3,
    title: "Krog Street Eats",
    location: "Inman Park",
    people: 145,
  },
  {
    rank: 4,
    title: "Fox Theatre Night",
    location: "Midtown",
    people: 98,
  },
];

const communities = [
  {
    name: "Soar Higher",
    members: 83,
  },
  {
    name: "Elevated Beings",
    members: 45,
  },
  {
    name: "Atlanta Foodies",
    members: 312,
  },
  {
    name: "BeltLine Crew",
    members: 189,
  },
  {
    name: "Nova's Pack",
    members: 420,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-warm-gray">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Welcome Bar */}
        <NovaGreeting name="Marcus" points={1240} tier="Explorer" />

        {/* World Cup Banner */}
        <div
          className="relative rounded-2xl overflow-hidden shadow-lg"
          style={{
            animation: "fadeInUp 0.5s ease-out 0.05s both",
          }}
        >
          <PlaceImage
            src="/images/soccer-fans.jpg"
            alt="Stadium"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/80 to-navy/60" />
          <div className="relative z-10 p-6 sm:p-8">
            <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-2">
              Hot Right Now
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
              FIFA World Cup comes to Atlanta!
            </h2>
            <p className="text-white/70 text-sm mb-5">
              12 match-day activations live now
            </p>
            <a href="/worldcup" className="inline-block bg-gold hover:bg-gold-dark text-navy font-semibold px-6 py-2.5 rounded-full transition-colors shadow-md">
              Explore World Cup Hub
            </a>
            <div className="mt-5 pt-4 border-t border-white/10 text-sm flex flex-wrap gap-4 items-center">
              <span className="font-semibold text-white">
                USA 2 - 1 WAL
              </span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-white/60">
                Next: BRA vs GER Tomorrow 3pm
              </span>
            </div>
          </div>
        </div>

        {/* Near You Section */}
        <section
          style={{
            animation: "fadeInUp 0.5s ease-out 0.1s both",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-navy">Near You</h2>
            <a
              href="/discover"
              className="flex items-center gap-1 text-coral text-sm font-medium hover:underline"
            >
              See All
              <ChevronRight size={16} />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nearYouActivations.map((item) => (
              <a
                key={item.title}
                href="/activation"
                className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer block"
              >
                <div className="relative h-40 overflow-hidden">
                  <PlaceImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary mt-0.5 flex items-center gap-1">
                    <MapPin size={12} className="text-text-muted" />
                    {item.location}
                  </p>
                  <span className="inline-block bg-gold-light text-gold-dark text-xs font-medium px-2.5 py-0.5 rounded-full mt-2">
                    {item.reward}
                  </span>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-warm-gray">
                    <span className="text-xs text-text-muted">
                      {item.tasks} task{item.tasks !== 1 ? "s" : ""}
                    </span>
                    <span className="text-xs text-text-muted">{item.people} people</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Your Active Challenges */}
        <section
          style={{
            animation: "fadeInUp 0.5s ease-out 0.15s both",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-navy">Your Active Challenges</h2>
            <a href="/discover" className="text-sm font-medium text-gold-dark hover:underline">See All &gt;</a>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-warm-gray-dark/30 divide-y divide-warm-gray-dark/20">
            {activeChallenges.map((c) => (
              <a key={c.title} href="/activation" className="flex items-center gap-4 px-5 py-4 hover:bg-warm-gray/50 transition-colors first:rounded-t-2xl last:rounded-b-2xl">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-text-primary text-sm truncate">{c.title}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-warm-gray rounded-full overflow-hidden">
                      <div className="bg-gold h-1.5 rounded-full" style={{ width: `${(c.done / c.total) * 100}%` }} />
                    </div>
                    <span className="text-xs text-text-muted whitespace-nowrap">{c.done}/{c.total}</span>
                  </div>
                </div>
                <svg className="h-4 w-4 text-text-muted flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </section>

        {/* Trending + Communities Split Layout */}
        <div
          className="grid grid-cols-1 lg:grid-cols-5 gap-6"
          style={{
            animation: "fadeInUp 0.5s ease-out 0.2s both",
          }}
        >
          {/* Trending in Atlanta */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-warm-gray-dark/30 p-5">
              <h2 className="text-lg font-bold text-navy mb-4">Trending in Atlanta</h2>
              <div className="space-y-3">
                {trending.map((item) => (
                  <a key={item.rank} href="/activation" className="flex items-center gap-3 group">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${item.rank === 1 ? 'bg-gold text-white' : 'bg-warm-gray text-text-secondary'}`}>
                      {item.rank}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-navy group-hover:text-gold-dark transition-colors truncate">{item.title}</p>
                      <p className="text-xs text-text-muted">{item.location}</p>
                    </div>
                    <span className="text-xs text-text-muted">{item.people} people</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Top Communities */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-warm-gray-dark/30 p-5">
              <h2 className="text-lg font-bold text-navy mb-4">Top Communities</h2>
              <div className="space-y-3">
                {communities.map((c) => (
                  <a key={c.name} href="/discover" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 bg-navy rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {c.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-navy group-hover:text-gold-dark transition-colors truncate">{c.name}</p>
                      <p className="text-xs text-text-muted">{c.members} members</p>
                    </div>
                  </a>
                ))}
                <a href="/discover" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 bg-gold/10 rounded-full flex items-center justify-center text-gold-dark text-lg font-bold flex-shrink-0">+</div>
                  <p className="text-sm font-medium text-gold-dark group-hover:underline">Discover More</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
