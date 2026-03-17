"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import PlaceImage from "@/components/PlaceImage";
import { Search, Users, Zap, Star } from "lucide-react";

/* ─── Data ─── */

const categories = [
  "All",
  "Food & Drink",
  "Fitness",
  "Arts & Culture",
  "Nightlife",
  "Sports",
  "Neighborhoods",
];

const communities = [
  {
    name: "Soar Higher",
    initial: "S",
    members: 83,
    activations: 166,
    description:
      "Atlanta's OG Skylark crew. If it's happening in ATL, we're there.",
    color: "bg-navy",
  },
  {
    name: "Elevated Beings",
    initial: "E",
    members: 45,
    activations: 28,
    description:
      "Wellness, mindfulness, and good vibes across Atlanta.",
    color: "bg-emerald",
  },
  {
    name: "Atlanta Foodies",
    initial: "A",
    members: 312,
    activations: 89,
    description:
      "If it's edible in Atlanta, we've tried it. Restaurant crawls, food halls, hidden gems.",
    color: "bg-coral",
  },
  {
    name: "BeltLine Crew",
    initial: "B",
    members: 189,
    activations: 54,
    description:
      "Walking, running, biking the BeltLine. Plus every mural and pop-up along the way.",
    color: "bg-sky",
  },
  {
    name: "Nova's Pack",
    initial: "N",
    members: 420,
    activations: 42,
    description:
      "Nova's personal community. Bonus points, surprise drops, and first access to new features.",
    color: "bg-gold-dark",
  },
  {
    name: "West End Collective",
    initial: "W",
    members: 67,
    activations: 23,
    description:
      "Supporting West End businesses and culture. Monday Night Brewing regulars welcome.",
    color: "bg-navy-light",
  },
  {
    name: "Midtown Movers",
    initial: "M",
    members: 156,
    activations: 67,
    description:
      "Piedmont Park, Fox Theatre, Ponce City Market. Midtown is our playground.",
    color: "bg-sunset",
  },
  {
    name: "World Cup Atlanta",
    initial: "W",
    members: 890,
    activations: 15,
    description:
      "Everything World Cup 2026 in Atlanta. Watch parties, fan zones, and match-day activations.",
    color: "bg-atl-red",
  },
];

/* ─── Page ─── */

export default function CommunitiesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        {/* ─── Page Header ─── */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-navy">Communities</h1>
          <p className="mt-2 text-text-secondary">
            Find your people. Join communities around the places and interests
            you love.
          </p>
        </div>

        {/* ─── Search Bar ─── */}
        <div className="relative mb-8">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
            size={20}
          />
          <input
            type="text"
            placeholder="Search communities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 w-full rounded-full bg-white pl-12 pr-4 text-sm text-navy shadow-sm border border-warm-gray-dark/60 outline-none transition-colors placeholder:text-text-muted focus:border-gold focus:ring-1 focus:ring-gold/50"
          />
        </div>

        {/* ─── Featured Community Hero Card ─── */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-navy-light to-navy p-6 sm:p-8">
          {/* Decorative elements */}
          <div className="pointer-events-none absolute top-0 right-0 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 rounded-full bg-gold/5 blur-2xl" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
              <Star size={12} className="fill-gold" />
              Featured Community
            </span>

            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              Soar Higher
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">
              The original Skylark community. Atlanta&rsquo;s most active group
              of explorers and reward hunters.
            </p>

            <div className="mt-4 flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-sm text-white/50">
                <Users size={14} />
                83 members
              </span>
              <span className="flex items-center gap-1.5 text-sm text-white/50">
                <Zap size={14} />
                166 activations
              </span>
            </div>

            <button className="mt-6 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy transition-all duration-200 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20">
              Join Community
            </button>
          </div>
        </div>

        {/* ─── Category Filter Tabs ─── */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-navy text-white"
                  : "bg-warm-gray text-text-secondary hover:bg-warm-gray-dark hover:text-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ─── Communities Grid ─── */}
        <div className="grid gap-3 sm:grid-cols-2">
          {communities.map((community) => (
            <div
              key={community.name}
              className="flex items-start gap-4 rounded-xl border border-warm-gray-dark/60 bg-white p-4 transition-shadow duration-200 hover:shadow-warm"
            >
              {/* Avatar */}
              <div
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full ${community.color} text-white text-sm font-bold`}
              >
                {community.initial}
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-navy leading-tight">
                    {community.name}
                  </h3>
                  <button className="flex-shrink-0 rounded-full border border-gold px-3 py-1 text-xs font-semibold text-gold-dark transition-colors hover:bg-gold/10">
                    Join
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <Users size={12} />
                    {community.members}
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap size={12} />
                    {community.activations}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-snug text-text-secondary line-clamp-2">
                  {community.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ─── Start a Community CTA ─── */}
        <div className="mt-10 mb-8 rounded-2xl bg-warm-gray p-6 sm:p-8 text-center">
          <h3 className="text-xl font-bold text-navy">
            Want to build your own community?
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
            Whether you&rsquo;re a business, event organizer, or just passionate
            about Atlanta, you can create a community on Skylark.
          </p>
          <button className="mt-6 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy transition-all duration-200 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20">
            Create a Community
          </button>
        </div>
      </div>
    </main>
  );
}
