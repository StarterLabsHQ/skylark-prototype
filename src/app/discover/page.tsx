"use client";

import Navbar from "@/components/Navbar";
import PlaceImage from "@/components/PlaceImage";
import {
  Search,
  Utensils,
  Dumbbell,
  Music,
  Palette,
  Calendar,
  Moon,
  MapPin,
  Users,
  ChevronDown,
  SlidersHorizontal,
  Star,
} from "lucide-react";

const categories = [
  { label: "All", active: true, icon: null },
  { label: "Food & Drink", active: false, icon: Utensils },
  { label: "Fitness", active: false, icon: Dumbbell },
  { label: "Music", active: false, icon: Music },
  { label: "Art", active: false, icon: Palette },
  { label: "Events", active: false, icon: Calendar },
  { label: "Nightlife", active: false, icon: Moon },
];

const neighborhoods = [
  "Midtown",
  "East ATL Village",
  "Buckhead",
  "Decatur",
  "West End",
  "Old Fourth Ward",
  "Inman Park",
  "Little Five Points",
];

const filters = ["Reward Type", "Distance", "Participants", "Sort"];

const activations = [
  {
    title: "Krog Street Market",
    subtitle: "Food Hall Tour",
    location: "Inman Park",
    tasks: 5,
    reward: "$25 Gift Card",
    people: 234,
    image:
      "/images/krog-street.jpg",
    featured: true,
  },
  {
    title: "Monday Night Brewing",
    subtitle: "Tap Room Challenge",
    location: "West End",
    tasks: 2,
    reward: "15% Off",
    people: 89,
    image:
      "/images/monday-night.jpg",
    featured: false,
  },
  {
    title: "Ponce City Market",
    subtitle: "Rooftop Experience",
    location: "O4W",
    tasks: 4,
    reward: "Free Pass",
    people: 312,
    image:
      "/images/ponce-city.jpg",
    featured: false,
  },
  {
    title: "Fox Theatre",
    subtitle: "Broadway Night",
    location: "Midtown",
    tasks: 3,
    reward: "Win Tickets",
    people: 156,
    image:
      "/images/fox-theatre.jpg",
    featured: false,
  },
  {
    title: "Piedmont Park",
    subtitle: "Sunrise Yoga",
    location: "Midtown",
    tasks: 1,
    reward: "Free Class",
    people: 45,
    image:
      "/images/piedmont-yoga.jpg",
    featured: false,
  },
  {
    title: "Atlanta BeltLine",
    subtitle: "Eastside Trail Walk",
    location: "Inman Park",
    tasks: 5,
    reward: "Win $50",
    people: 512,
    image:
      "/images/beltline.jpg",
    featured: false,
  },
  {
    title: "Decatur Square",
    subtitle: "Coffee Crawl",
    location: "Decatur",
    tasks: 4,
    reward: "Free Bag of Beans",
    people: 78,
    image:
      "/images/coffee-shop.jpg",
    featured: false,
  },
  {
    title: "Little Five Points",
    subtitle: "Mural Hunt",
    location: "L5P",
    tasks: 6,
    reward: "Art Print",
    people: 123,
    image:
      "/images/mural.jpg",
    featured: false,
  },
  {
    title: "Buckhead Village",
    subtitle: "Shop & Earn",
    location: "Buckhead",
    tasks: 3,
    reward: "20% Off",
    people: 67,
    image:
      "/images/buckhead-shop.jpg",
    featured: false,
  },
];

function ActivationCard({
  item,
  featured = false,
}: {
  item: (typeof activations)[0];
  featured?: boolean;
}) {
  return (
    <a
      href="/activation"
      className={`group bg-white rounded-xl shadow-sm hover:shadow-lg hover:scale-[1.02] hover:border-gold border border-transparent transition-all duration-300 overflow-hidden cursor-pointer block ${
        featured ? "col-span-1 md:col-span-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${featured ? "h-56 sm:h-64" : "h-44"}`}
      >
        <PlaceImage
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-gold text-navy text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
            <Star size={12} fill="currentColor" />
            Featured
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-white/90">
            <MapPin size={13} />
            <span className="text-sm font-medium">{item.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-white/80">
            <Users size={13} />
            <span className="text-xs font-medium">{item.people}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className={`font-semibold text-text-primary ${featured ? "text-lg" : ""}`}>
          {item.title}
        </h3>
        <p className="text-sm text-text-secondary mt-0.5">{item.subtitle}</p>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-warm-gray">
          <span className="text-xs text-text-muted bg-warm-gray px-2.5 py-1 rounded-full">
            {item.tasks} task{item.tasks !== 1 ? "s" : ""}
          </span>
          <span className="bg-gold-light text-gold-dark rounded-full px-2.5 py-1 text-[11px] font-semibold">
            {item.reward}
          </span>
        </div>
      </div>
    </a>
  );
}

export default function DiscoverPage() {
  const featured = activations[0];
  const rest = activations.slice(1);
  const activeFilterCount = 1;

  return (
    <div className="min-h-screen bg-warm-gray">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page Title */}
        <div
          style={{
            animation: "fadeInUp 0.4s ease-out both",
          }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-navy">
            Discover Atlanta
          </h1>
          <p className="text-text-secondary mt-1">
            Explore activations happening near you
          </p>
        </div>

        {/* Search Bar */}
        <div
          className="relative"
          style={{
            animation: "fadeInUp 0.4s ease-out 0.05s both",
          }}
        >
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Search activations, businesses, neighborhoods..."
            className="w-full bg-white rounded-full h-14 pl-12 pr-5 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-navy shadow-md text-sm"
          />
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap gap-2"
          style={{
            animation: "fadeInUp 0.4s ease-out 0.1s both",
          }}
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.label}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  cat.active
                    ? "bg-navy text-white shadow-md"
                    : "bg-white text-text-secondary hover:bg-warm-gray-dark shadow-sm"
                }`}
              >
                {Icon && <Icon size={15} />}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Neighborhood Chips */}
        <div
          className="flex flex-wrap gap-2"
          style={{
            animation: "fadeInUp 0.4s ease-out 0.15s both",
          }}
        >
          {neighborhoods.map((n) => (
            <button
              key={n}
              className="flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-medium bg-white text-navy border border-warm-gray-dark hover:border-gold hover:bg-gold-light transition-all duration-200"
            >
              <MapPin size={11} className="text-text-muted" />
              {n}
            </button>
          ))}
          <button className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gold-light text-gold-dark hover:bg-gold-light/80 transition-colors">
            + More
          </button>
        </div>

        {/* Filter Row */}
        <div
          className="flex flex-wrap items-center gap-2 py-3 px-4 bg-white/60 backdrop-blur-sm rounded-xl border border-warm-gray-dark"
          style={{
            animation: "fadeInUp 0.4s ease-out 0.2s both",
          }}
        >
          <SlidersHorizontal size={16} className="text-text-secondary" />
          <span className="text-sm font-medium text-text-secondary mr-1">
            Filters
          </span>
          {filters.map((f) => (
            <button
              key={f}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white text-text-primary shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-gold"
            >
              {f}
              <ChevronDown size={13} className="text-text-muted" />
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div
          className="flex items-center gap-2 text-sm text-text-secondary"
          style={{
            animation: "fadeInUp 0.4s ease-out 0.25s both",
          }}
        >
          <span className="font-medium">234 activations</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>
            {activeFilterCount} filter{activeFilterCount !== 1 ? "s" : ""}{" "}
            active
          </span>
        </div>

        {/* Featured Card */}
        <div
          style={{
            animation: "fadeInUp 0.4s ease-out 0.3s both",
          }}
        >
          <ActivationCard item={featured} featured />
        </div>

        {/* Results Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{
            animation: "fadeInUp 0.5s ease-out 0.35s both",
          }}
        >
          {rest.map((item) => (
            <ActivationCard key={item.title} item={item} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center pt-4 pb-8">
          <button className="px-8 py-3 rounded-full border-2 border-navy text-navy font-semibold hover:bg-navy hover:text-white transition-all duration-300">
            Load More
          </button>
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
