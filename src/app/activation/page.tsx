"use client";

import PlaceImage from "@/components/PlaceImage";
import {
  MapPin,
  Users,
  Clock,
  Gift,
  Share2,
  Bookmark,
  Flag,
  BadgeCheck,
  Navigation,
  Instagram,
  Camera,
  Star,
  Send,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const challenges = [
  {
    id: 1,
    title: "Visit Krog Street Market",
    type: "GeoLocation",
    required: true,
  },
  {
    id: 2,
    title: "Follow @krogstreet on Instagram",
    type: "Instagram",
    required: true,
  },
  {
    id: 3,
    title: "Take a photo of your favorite stall",
    type: "Upload",
    required: true,
  },
  {
    id: 4,
    title: "Rate us on Google",
    type: "Google Review",
    required: false,
  },
  {
    id: 5,
    title: "Share your experience",
    type: "Social Share",
    required: false,
  },
];

const similarExperiences = [
  {
    title: "Ponce City Market Tour",
    location: "Old Fourth Ward",
    image:
      "/images/ponce-city.jpg",
    reward: "$15 Gift Card",
    participants: 189,
  },
  {
    title: "Little Five Points Crawl",
    location: "Little Five Points",
    image:
      "/images/monday-night.jpg",
    reward: "20% Off Voucher",
    participants: 312,
  },
  {
    title: "BeltLine Art Walk",
    location: "Inman Park",
    image:
      "/images/stadium.jpg",
    reward: "500 Points",
    participants: 456,
  },
];

function ChallengeIcon({ type }: { type: string }) {
  const cls = "h-4 w-4 text-text-muted";
  switch (type) {
    case "GeoLocation":
      return <Navigation className={cls} />;
    case "Instagram":
      return <Instagram className={cls} />;
    case "Upload":
      return <Camera className={cls} />;
    case "Google Review":
      return <Star className={cls} />;
    case "Social Share":
      return <Send className={cls} />;
    default:
      return null;
  }
}

export default function ActivationPage() {
  return (
    <div className="min-h-screen bg-warm-gray">
      {/* Top bar with breadcrumbs */}
      <div className="bg-white border-b border-warm-gray-dark">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-1.5 text-sm">
            <a
              href="/home"
              className="text-text-muted hover:text-navy transition-colors font-medium"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
            <a
              href="/discover"
              className="text-text-muted hover:text-navy transition-colors font-medium"
            >
              Discover
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
            <span className="text-navy font-semibold">
              Krog Street Market
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Image */}
        <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden mb-8">
          <PlaceImage
            src="/images/krog-street.jpg"
            alt="Krog Street Market food hall interior"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
          <div className="relative z-10 flex flex-col justify-end h-full p-8">
            <p
              className="text-white/70 text-sm font-semibold uppercase"
              style={{ letterSpacing: "0.12em" }}
            >
              Krog Street Market
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mt-1.5">
              Food Hall Tour
            </h1>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT column */}
          <div className="flex-1 lg:w-2/3 space-y-10">
            {/* Business info */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                {/* Business avatar */}
                <div className="h-10 w-10 rounded-full bg-emerald flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  KS
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-navy">
                      Krog Street Market
                    </h2>
                    <BadgeCheck className="h-5 w-5 text-emerald" />
                  </div>
                  <a
                    href="/discover"
                    className="text-gold-dark text-sm font-medium hover:underline"
                  >
                    by Krog Street Community
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1 text-text-secondary text-sm mt-2">
                <MapPin className="h-4 w-4" />
                Inman Park, Atlanta
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-1.5 text-text-secondary text-sm">
                  <Users className="h-4 w-4" />
                  <span className="font-medium">234 participants</span>
                </div>
                <div className="flex items-center gap-1.5 text-text-secondary text-sm">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">Ends in 3d 12h</span>
                </div>
              </div>
            </div>

            {/* Challenges */}
            <div>
              <h3 className="text-lg font-bold text-navy mb-5">
                CHALLENGES ({challenges.length})
              </h3>
              <div className="space-y-3">
                {challenges.map((c) => (
                  <div
                    key={c.id}
                    className={`flex items-center gap-4 bg-white rounded-xl px-5 py-4 border-l-4 transition-all hover:shadow-md hover:-translate-y-px cursor-pointer ${
                      c.required
                        ? "border-l-gold"
                        : "border-l-warm-gray-dark"
                    }`}
                  >
                    {/* Styled checkbox */}
                    <div
                      className="h-6 w-6 rounded-full border-2 border-warm-gray-dark flex-shrink-0"
                      style={{
                        boxShadow: "inset 0 2px 4px rgba(0,0,0,0.08)",
                        background:
                          "linear-gradient(to bottom, #f9f9f7, #f3f1ec)",
                      }}
                    />
                    {/* Icon */}
                    <ChallengeIcon type={c.type} />
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-text-primary truncate">
                        {c.title}
                      </p>
                    </div>
                    {/* Type pill */}
                    <span className="hidden sm:inline-flex px-2.5 py-0.5 text-xs font-medium bg-warm-gray text-text-secondary rounded-full">
                      {c.type}
                    </span>
                    {/* Required tag */}
                    <span
                      className={`text-xs font-semibold ${
                        c.required ? "text-gold-dark" : "text-text-muted"
                      }`}
                    >
                      {c.required ? "Required" : "Optional"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* About */}
            <div>
              <h3 className="text-lg font-bold text-navy mb-3">
                About This Experience
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Explore Atlanta&apos;s favorite food hall! Visit the market,
                discover amazing local vendors from around the world, and share
                your experience to win a $25 gift card. Krog Street Market is
                home to over 20 local food vendors, shops, and restaurants
                &mdash; from craft coffee to artisan tacos, there&apos;s
                something for every palate.
              </p>
            </div>

            {/* Action row */}
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary border border-warm-gray-dark rounded-lg hover:bg-white hover:border-warm-gray-dark/80 transition-colors">
                <Share2 className="h-4 w-4" />
                Share
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary border border-warm-gray-dark rounded-lg hover:bg-white hover:border-warm-gray-dark/80 transition-colors">
                <Bookmark className="h-4 w-4" />
                Save
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary border border-warm-gray-dark rounded-lg hover:bg-white hover:border-warm-gray-dark/80 transition-colors">
                <Flag className="h-4 w-4" />
                Report
              </button>
            </div>
          </div>

          {/* RIGHT column */}
          <div className="lg:w-1/3">
            <div
              className="sticky top-8 bg-white rounded-2xl p-6 shadow-sm border border-warm-gray-dark/50 overflow-hidden"
            >
              {/* Gold shimmer top border */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background:
                    "linear-gradient(90deg, #B88A2A, #D4A843, #E8DCC8, #D4A843, #B88A2A)",
                }}
              />
              <h3 className="text-xs font-bold tracking-widest text-text-muted uppercase mb-6 mt-1">
                Your Reward
              </h3>
              <div className="flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-4">
                  <Gift className="h-8 w-8 text-gold" />
                </div>
                <p className="text-2xl font-bold text-navy">$25 Gift Card</p>
                <p className="text-text-secondary text-sm mt-1">
                  10 winners (raffle)
                </p>
                <p className="text-text-muted text-sm mt-1">
                  Drawing: June 15, 2026
                </p>

                <button className="mt-6 w-full py-4 bg-gold hover:bg-gold-dark text-white font-semibold rounded-full transition-all text-lg inline-flex items-center justify-center gap-2.5 shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5">
                  Start Challenges
                  <ArrowRight className="h-5 w-5" />
                </button>
                <p className="text-sm text-text-muted mt-3">
                  Free to participate
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Experiences */}
        <section className="mt-16 mb-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-navy">
              Similar Experiences
            </h2>
            <a
              href="/discover"
              className="text-gold-dark text-sm font-medium hover:underline inline-flex items-center gap-1"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {similarExperiences.map((exp) => (
              <a
                key={exp.title}
                href="/activation"
                className="bg-white rounded-2xl overflow-hidden border border-warm-gray-dark/30 hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1 block"
              >
                <div className="relative h-40 overflow-hidden">
                  <PlaceImage
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-navy text-sm group-hover:text-gold-dark transition-colors">
                    {exp.title}
                  </h3>
                  <div className="flex items-center gap-1 text-text-muted text-xs mt-1.5">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-warm-gray">
                    <span className="text-gold-dark font-semibold text-sm">
                      {exp.reward}
                    </span>
                    <span className="text-text-muted text-xs">
                      {exp.participants} joined
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
