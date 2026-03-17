"use client";

import Link from "next/link";
import PlaceImage from "@/components/PlaceImage";
import Nova from "@/components/Nova";

/* ─── Data ─── */

const activations = [
  {
    place: "Krog Street Market",
    title: "Food Hall Tour",
    neighborhood: "Inman Park",
    tasks: 3,
    reward: "$25 Gift Card",
    participants: 234,
    image: "/images/krog-street.jpg",
    featured: true,
  },
  {
    place: "Monday Night Brewing",
    title: "Tap Room Challenge",
    neighborhood: "West End",
    tasks: 2,
    reward: "15% Off Tab",
    participants: 89,
    image: "/images/monday-night.jpg",
    featured: false,
  },
  {
    place: "Atlanta BeltLine",
    title: "Eastside Trail Walk",
    neighborhood: "Old Fourth Ward",
    tasks: 5,
    reward: "Win $50 Gift Card",
    participants: 512,
    image: "/images/beltline.jpg",
    featured: false,
  },
];

const businesses = [
  { name: "Midtown Grill", width: "w-28" },
  { name: "Ponce City Brewing", width: "w-36" },
  { name: "Krog Street Market", width: "w-36" },
  { name: "Monday Night Brewing", width: "w-40" },
  { name: "The Optimist", width: "w-28" },
  { name: "Staplehouse", width: "w-28" },
];

/* ─── Helpers ─── */

function AvatarStack({ count }: { count: number }) {
  const colors = ["bg-gold", "bg-navy-light", "bg-emerald"];
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {colors.map((c, i) => (
          <div
            key={i}
            className={`h-6 w-6 rounded-full border-2 border-white ${c}`}
          />
        ))}
      </div>
      <span className="ml-2 text-xs text-text-secondary font-medium">
        {count}+ joined
      </span>
    </div>
  );
}

function StarRating({ stars }: { stars: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < stars ? "text-gold" : "text-warm-gray-dark"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ─── World Cup countdown ─── */
function getDaysUntilWorldCup(): number {
  const kickoff = new Date("2026-06-11T00:00:00");
  const now = new Date();
  const diff = kickoff.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

/* ─── Page ─── */

export default function Home() {
  const daysLeft = getDaysUntilWorldCup();

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* ─── Global Animations ─── */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(24px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50%      { transform: translateY(-8px); }
            }
            @keyframes floatSlow {
              0%, 100% { transform: translateY(0px) rotate(-1deg); }
              50%      { transform: translateY(-12px) rotate(1deg); }
            }
            @keyframes blobMove {
              0%, 100% { transform: translate(0, 0) scale(1); }
              33%      { transform: translate(30px, -50px) scale(1.1); }
              66%      { transform: translate(-20px, 20px) scale(0.9); }
            }
            @keyframes pulse-dot {
              0%, 100% { opacity: 1; transform: scale(1); }
              50%      { opacity: 0.5; transform: scale(1.5); }
            }
            @keyframes countUp {
              from { opacity: 0; transform: translateY(10px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            .anim-fade-in-up {
              animation: fadeInUp 0.7s ease-out both;
            }
            .anim-fade-in-up-delay-1 {
              animation: fadeInUp 0.7s ease-out 0.15s both;
            }
            .anim-fade-in-up-delay-2 {
              animation: fadeInUp 0.7s ease-out 0.3s both;
            }
            .anim-fade-in-up-delay-3 {
              animation: fadeInUp 0.7s ease-out 0.45s both;
            }
            .anim-float {
              animation: float 6s ease-in-out infinite;
            }
            .anim-float-slow {
              animation: floatSlow 8s ease-in-out infinite;
            }
            .noise-overlay::before {
              content: '';
              position: absolute;
              inset: 0;
              opacity: 0.03;
              background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
              pointer-events: none;
              z-index: 1;
            }
            .topo-bg {
              background-image: url("data:image/svg+xml,%3Csvg width='600' height='600' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4A843' stroke-width='0.5' opacity='0.07'%3E%3Ccircle cx='300' cy='300' r='50'/%3E%3Ccircle cx='300' cy='300' r='100'/%3E%3Ccircle cx='300' cy='300' r='150'/%3E%3Ccircle cx='300' cy='300' r='200'/%3E%3Ccircle cx='300' cy='300' r='250'/%3E%3Ccircle cx='300' cy='300' r='300'/%3E%3Ccircle cx='100' cy='100' r='40'/%3E%3Ccircle cx='100' cy='100' r='80'/%3E%3Ccircle cx='100' cy='100' r='120'/%3E%3Ccircle cx='500' cy='500' r='60'/%3E%3Ccircle cx='500' cy='500' r='120'/%3E%3Ccircle cx='500' cy='500' r='180'/%3E%3C/g%3E%3C/svg%3E");
            }
          `,
        }}
      />

      {/* ─── Sticky Nav ─── */}
      <nav className="sticky top-0 z-50 border-b border-warm-gray-dark/40 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center">
            <span className="flex items-center">
              <img src="/images/skylark-logo.svg" alt="Skylark" className="h-8 w-auto" style={{filter: "invert(1) hue-rotate(180deg)"}} />
            </span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-text-secondary md:flex">
            <a
              href="#how"
              className="transition-colors duration-200 hover:text-navy"
            >
              How It Works
            </a>
            <a
              href="#proof"
              className="transition-colors duration-200 hover:text-navy"
            >
              Proof
            </a>
            <a
              href="#business"
              className="transition-colors duration-200 hover:text-navy"
            >
              For Business
            </a>
            <a
              href="#worldcup"
              className="transition-colors duration-200 hover:text-navy"
            >
              World Cup
            </a>
            <Link
              href="/home"
              className="rounded-full bg-navy px-5 py-2.5 text-white transition-all duration-200 hover:bg-navy-light hover:shadow-lg hover:shadow-navy/20"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative bg-white px-6 pb-24 pt-20 lg:pb-32 lg:pt-28">
        {/* Animated gradient blob */}
        <div
          className="pointer-events-none absolute left-1/4 top-1/4 -z-0 h-[500px] w-[500px] rounded-full bg-gold/10 blur-3xl"
          style={{ animation: "blobMove 20s ease-in-out infinite" }}
        />
        <div
          className="pointer-events-none absolute right-1/4 bottom-1/4 -z-0 h-[400px] w-[400px] rounded-full bg-navy/5 blur-3xl"
          style={{ animation: "blobMove 25s ease-in-out infinite reverse" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
            {/* Left: Text */}
            <div className="anim-fade-in-up max-w-xl">
              {/* Pill badge */}
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald/20 bg-emerald/5 px-4 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className="absolute inline-flex h-full w-full rounded-full bg-emerald"
                    style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
                  />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald" />
                </span>
                <span className="text-sm font-medium text-emerald">
                  Now live in Atlanta
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-navy md:text-6xl lg:text-7xl">
                Engage{" "}
                <span className="relative inline-block">
                  Atlanta
                  <span className="absolute -bottom-2 left-0 h-3 w-full rounded-full bg-gold/30" />
                </span>
                .
              </h1>

              <p className="mt-6 max-w-md text-lg leading-relaxed text-text-secondary lg:text-xl">
                Your city is full of hidden gems. Find them, complete fun
                challenges, and earn real rewards along the way.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/home"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-base font-semibold text-white shadow-xl shadow-navy/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-navy/30"
                >
                  Start Exploring
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
                <Link
                  href="/business"
                  className="inline-flex items-center justify-center rounded-full border-2 border-navy/10 px-8 py-4 text-base font-semibold text-navy transition-all duration-300 hover:border-gold hover:bg-gold/5"
                >
                  Grow My Business
                </Link>
              </div>

              {/* Micro-proof */}
              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {["bg-gold", "bg-emerald", "bg-atl-red", "bg-navy-light"].map(
                    (c, i) => (
                      <div
                        key={i}
                        className={`h-8 w-8 rounded-full border-2 border-white ${c}`}
                      />
                    )
                  )}
                </div>
                <p className="text-sm text-text-secondary">
                  <span className="font-semibold text-navy">Join 980+</span> Atlantans
                  earning rewards this week
                </p>
              </div>

              <div className="mt-6">
                <Nova size="sm" message="I found 12 new activations near you!" />
              </div>
            </div>

            {/* Right: Card composition */}
            <div className="anim-fade-in-up-delay-1 relative hidden h-[520px] lg:block">
              {/* Card 1 - Background, tilted left */}
              <div
                className="anim-float-slow absolute left-0 top-8 w-72 overflow-hidden rounded-2xl border border-warm-gray-dark/50 bg-white shadow-xl shadow-navy/5 transition-transform duration-500"
                style={{ transform: "rotate(-3deg)" }}
              >
                <PlaceImage
                  src={activations[2].image}
                  alt={activations[2].place}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-navy">{activations[2].place}</h3>
                  </div>
                  <p className="mt-1 text-xs font-medium text-text-muted">
                    {activations[2].neighborhood}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-semibold text-emerald">
                      {activations[2].reward}
                    </span>
                    <AvatarStack count={activations[2].participants} />
                  </div>
                </div>
              </div>

              {/* Card 2 - Middle, tilted right */}
              <div
                className="anim-float absolute right-0 top-16 w-72 overflow-hidden rounded-2xl border border-warm-gray-dark/50 bg-white shadow-xl shadow-navy/5 transition-transform duration-500"
                style={{ transform: "rotate(2deg)" }}
              >
                <PlaceImage
                  src={activations[1].image}
                  alt={activations[1].place}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-navy">{activations[1].place}</h3>
                  </div>
                  <p className="mt-1 text-xs font-medium text-text-muted">
                    {activations[1].neighborhood}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-semibold text-emerald">
                      {activations[1].reward}
                    </span>
                    <AvatarStack count={activations[1].participants} />
                  </div>
                </div>
              </div>

              {/* Card 3 - Featured, front center */}
              <div
                className="anim-float absolute left-1/2 top-44 z-10 w-80 -translate-x-1/2 overflow-hidden rounded-2xl border-2 border-gold/60 bg-white shadow-2xl shadow-gold/10 transition-transform duration-500"
                style={{ transform: "translateX(-50%) rotate(1deg)" }}
              >
                <div className="relative">
                  <PlaceImage
                    src={activations[0].image}
                    alt={activations[0].place}
                    className="h-44 w-full object-cover"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy shadow-lg">
                    Featured
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy">
                    {activations[0].place}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-text-muted">
                    {activations[0].neighborhood}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="rounded-full bg-navy/5 px-2.5 py-1 text-xs font-medium text-navy">
                      {activations[0].tasks} tasks
                    </span>
                    <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-semibold text-emerald">
                      {activations[0].reward}
                    </span>
                  </div>
                  <div className="mt-4">
                    <AvatarStack count={activations[0].participants} />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile cards: horizontal scroll */}
            <div className="flex gap-4 overflow-x-auto pb-4 lg:hidden -mx-6 px-6">
              {activations.map((a) => (
                <div
                  key={a.place}
                  className={`min-w-[260px] flex-shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg ${
                    a.featured
                      ? "border-2 border-gold/60"
                      : "border border-warm-gray-dark/50"
                  }`}
                >
                  <PlaceImage
                    src={a.image}
                    alt={a.place}
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-navy">{a.place}</h3>
                    <p className="mt-1 text-xs text-text-muted">{a.neighborhood}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-semibold text-emerald">
                        {a.reward}
                      </span>
                      <AvatarStack count={a.participants} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how" className="relative bg-warm-gray px-6 py-24 lg:py-32 topo-bg">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-gold-dark">
              Easy as 1-2-3
            </span>
            <h2 className="mt-3 text-3xl font-bold text-navy md:text-4xl lg:text-5xl">
              How It Works
            </h2>
          </div>

          <div className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-6">
            {/* Gold gradient connector line (desktop) */}
            <div
              className="absolute left-[16%] right-[16%] top-[72px] hidden h-0.5 bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 md:block"
              aria-hidden="true"
            />

            {/* Step 1: Discover - mini phone/map scene */}
            <div className="anim-fade-in-up flex flex-col items-center text-center">
              <div className="relative z-10 w-36 h-36 rounded-3xl bg-white shadow-warm-lg overflow-hidden p-4 flex items-center justify-center">
                {/* Mini map scene */}
                <div className="w-full h-full rounded-xl bg-warm-gray relative overflow-hidden">
                  {/* Map streets */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/3 left-0 right-0 h-px bg-navy" />
                    <div className="absolute top-2/3 left-0 right-0 h-px bg-navy" />
                    <div className="absolute left-1/3 top-0 bottom-0 w-px bg-navy" />
                    <div className="absolute left-2/3 top-0 bottom-0 w-px bg-navy" />
                  </div>
                  {/* Location pins */}
                  <div className="absolute top-4 left-5 w-5 h-5 bg-coral rounded-full border-2 border-white shadow-sm" />
                  <div className="absolute top-8 right-4 w-4 h-4 bg-gold rounded-full border-2 border-white shadow-sm" />
                  <div className="absolute bottom-5 left-8 w-4 h-4 bg-sky rounded-full border-2 border-white shadow-sm" />
                  <div className="absolute bottom-3 right-6 w-5 h-5 bg-emerald rounded-full border-2 border-white shadow-sm animate-pulse" />
                  {/* Center user dot */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-navy rounded-full border-3 border-white shadow-md flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
              </div>
              <span className="mt-6 text-xs font-bold uppercase tracking-widest text-gold-dark">
                Step 01
              </span>
              <h3 className="mt-2 text-xl font-bold text-navy">Discover</h3>
              <p className="mt-3 max-w-[250px] text-sm leading-relaxed text-text-secondary">
                Browse what&rsquo;s happening at restaurants, bars, and local spots near you.
              </p>
            </div>

            {/* Step 2: Engage - mini challenge checklist */}
            <div className="anim-fade-in-up-delay-1 flex flex-col items-center text-center">
              <div className="relative z-10 w-36 h-36 rounded-3xl bg-white shadow-warm-lg overflow-hidden p-4 flex items-center justify-center">
                <div className="w-full space-y-2">
                  {/* Mini challenge items */}
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div className="flex-1 h-2 bg-warm-gray rounded-full" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div className="flex-1 h-2 bg-warm-gray rounded-full" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full border-2 border-gold flex-shrink-0" />
                    <div className="flex-1 h-2 bg-warm-gray rounded-full overflow-hidden">
                      <div className="w-1/2 h-full bg-gold rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full border-2 border-warm-gray-dark flex-shrink-0" />
                    <div className="flex-1 h-2 bg-warm-gray rounded-full" />
                  </div>
                  {/* Progress */}
                  <div className="text-[10px] font-bold text-gold-dark text-left mt-1">2 of 4 done</div>
                </div>
              </div>
              <span className="mt-6 text-xs font-bold uppercase tracking-widest text-gold-dark">
                Step 02
              </span>
              <h3 className="mt-2 text-xl font-bold text-navy">Engage</h3>
              <p className="mt-3 max-w-[250px] text-sm leading-relaxed text-text-secondary">
                Check in, snap a pic, answer a quiz, follow a page. Quick, easy, and actually fun.
              </p>
            </div>

            {/* Step 3: Earn - mini reward card */}
            <div className="anim-fade-in-up-delay-2 flex flex-col items-center text-center">
              <div className="relative z-10 w-36 h-36 rounded-3xl bg-white shadow-warm-lg overflow-hidden p-4 flex items-center justify-center">
                <div className="w-full text-center">
                  {/* Confetti dots */}
                  <div className="absolute top-3 left-4 w-1.5 h-1.5 rounded-full bg-coral" />
                  <div className="absolute top-5 right-5 w-1 h-1 rounded-full bg-sky" />
                  <div className="absolute top-2 right-8 w-1.5 h-1.5 rounded-full bg-gold" />
                  <div className="absolute bottom-6 left-5 w-1 h-1 rounded-full bg-lavender" />
                  {/* Gift/reward */}
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-2">
                    <span className="text-2xl">🎁</span>
                  </div>
                  <div className="text-xs font-bold text-navy">You won!</div>
                  <div className="mt-1 mx-auto px-3 py-1 rounded-full bg-gold/10 text-[10px] font-bold text-gold-dark">$25 Gift Card</div>
                  <div className="mt-1.5 flex justify-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold" />
                    ))}
                  </div>
                </div>
              </div>
              <span className="mt-6 text-xs font-bold uppercase tracking-widest text-gold-dark">
                Step 03
              </span>
              <h3 className="mt-2 text-xl font-bold text-navy">Earn</h3>
              <p className="mt-3 max-w-[250px] text-sm leading-relaxed text-text-secondary">
                Score discounts, gift cards, freebies, and exclusive access from places you already love.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Social Proof ─── */}
      <section id="proof" className="noise-overlay relative overflow-hidden px-6 py-24 lg:py-32">
        {/* Atlanta-themed background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-navy via-navy-light to-navy">
          {/* Subtle city skyline silhouette pattern */}
          <svg className="absolute bottom-0 left-0 w-full opacity-[0.04]" viewBox="0 0 1440 200" fill="white" preserveAspectRatio="none">
            <path d="M0,200 L0,160 L40,160 L40,120 L60,120 L60,140 L80,140 L80,100 L100,100 L100,80 L110,80 L110,60 L120,60 L120,80 L130,80 L130,100 L150,100 L150,120 L170,120 L170,90 L180,90 L180,70 L190,70 L190,50 L200,50 L200,30 L210,30 L210,50 L220,50 L220,70 L230,70 L230,100 L260,100 L260,130 L280,130 L280,110 L300,110 L300,80 L310,80 L310,60 L320,60 L320,40 L330,40 L330,20 L340,20 L340,40 L350,40 L350,80 L370,80 L370,110 L400,110 L400,140 L430,140 L430,120 L450,120 L450,100 L460,100 L460,70 L470,70 L470,50 L480,50 L480,70 L490,70 L490,90 L510,90 L510,120 L540,120 L540,150 L580,150 L580,130 L600,130 L600,110 L620,110 L620,90 L630,90 L630,60 L640,60 L640,40 L650,40 L650,60 L660,60 L660,80 L680,80 L680,110 L720,110 L720,140 L760,140 L760,120 L780,120 L780,90 L790,90 L790,70 L800,70 L800,90 L820,90 L820,120 L860,120 L860,140 L900,140 L900,110 L920,110 L920,80 L930,80 L930,50 L940,50 L940,30 L950,30 L950,50 L960,50 L960,80 L980,80 L980,100 L1020,100 L1020,130 L1060,130 L1060,150 L1100,150 L1100,120 L1120,120 L1120,90 L1130,90 L1130,70 L1140,70 L1140,90 L1160,90 L1160,110 L1200,110 L1200,140 L1240,140 L1240,160 L1280,160 L1280,130 L1300,130 L1300,110 L1320,110 L1320,130 L1360,130 L1360,150 L1400,150 L1400,170 L1440,170 L1440,200 Z" />
          </svg>
          {/* Decorative gold circles */}
          <div className="absolute top-20 left-[10%] h-64 w-64 rounded-full bg-gold/[0.03] blur-xl" />
          <div className="absolute bottom-20 right-[15%] h-48 w-48 rounded-full bg-gold/[0.04] blur-xl" />
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-gold">
              Don&rsquo;t just take our word for it
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Trusted by Atlanta Businesses
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-white/50">
              From Midtown to the West End, local businesses are seeing real results.
            </p>
          </div>

          {/* Logo row */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
            {businesses.map((b) => (
              <div
                key={b.name}
                className={`${b.width} flex h-16 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white/50 backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-white/10 hover:text-gold`}
              >
                {b.name}
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="mt-20 grid gap-8 md:grid-cols-2">
            <blockquote className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10">
              {/* Quote decoration */}
              <span
                className="absolute -left-2 -top-4 text-8xl font-serif leading-none text-gold/15 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <div className="relative">
                <StarRating stars={5} />
                <p className="mt-5 text-lg leading-relaxed text-white/90">
                  Skylark brought 234 new customers to our restaurant in just 2
                  weeks. The ROI on our first activation was unbelievable.
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy">
                    MG
                  </div>
                  <div>
                    <p className="font-bold text-white">Chef Mike</p>
                    <p className="text-sm text-white/40">Midtown Grill</p>
                  </div>
                </div>
              </div>
            </blockquote>

            <blockquote className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10">
              <span
                className="absolute -left-2 -top-4 text-8xl font-serif leading-none text-gold/15 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <div className="relative">
                <StarRating stars={5} />
                <p className="mt-5 text-lg leading-relaxed text-white/90">
                  We ran a World Cup watch party activation and sold out in 3 hours.
                  Our best Saturday revenue in two years.
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy">
                    PC
                  </div>
                  <div>
                    <p className="font-bold text-white">Sarah Chen</p>
                    <p className="text-sm text-white/40">Ponce City Brewing</p>
                  </div>
                </div>
              </div>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ─── For Business ─── */}
      <section
        id="business"
        className="noise-overlay relative overflow-hidden bg-navy px-6 py-24 lg:py-32"
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left: Text */}
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-gold">
                For Business
              </span>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                Your next regular is walking by right now.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
                Set up a campaign in under 5 minutes. Reach locals who actually
                want to visit. Only pay when it works.
              </p>
              <p className="mt-4 text-3xl font-bold text-gold">
                Campaigns starting at $8.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/business"
                  className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-dark hover:shadow-xl hover:shadow-gold/20"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/business"
                  className="inline-flex items-center justify-center rounded-full border-2 border-white/20 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                >
                  See Pricing
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-14 grid grid-cols-3 gap-8">
                {[
                  ["67+", "Activations"],
                  ["2.4K", "Users Engaged"],
                  ["$8", "Per Campaign"],
                ].map(([stat, label]) => (
                  <div key={label}>
                    <p
                      className="text-4xl font-bold text-gold md:text-5xl"
                      style={{ animation: "countUp 0.8s ease-out both" }}
                    >
                      {stat}
                    </p>
                    <div className="mt-2 h-0.5 w-8 bg-gold/30" />
                    <p className="mt-2 text-sm text-white/50">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dashboard mockup */}
            <div className="anim-float hidden lg:block">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white">Campaign Dashboard</h3>
                  <span className="rounded-full bg-emerald/20 px-3 py-1 text-xs font-semibold text-emerald">
                    Live
                  </span>
                </div>

                {/* Mini chart bars */}
                <div className="mt-6 flex items-end gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map(
                    (h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-gold/60 to-gold"
                        style={{ height: `${h}px` }}
                      />
                    )
                  )}
                </div>
                <div className="mt-2 flex justify-between text-xs text-white/30">
                  <span>Mon</span>
                  <span>Sun</span>
                </div>

                {/* Stats row */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    ["234", "Visitors"],
                    ["67%", "Conversion"],
                    ["$1.2K", "Revenue"],
                  ].map(([val, lab]) => (
                    <div
                      key={lab}
                      className="rounded-xl bg-white/5 p-3 text-center"
                    >
                      <p className="text-lg font-bold text-gold">{val}</p>
                      <p className="mt-0.5 text-xs text-white/40">{lab}</p>
                    </div>
                  ))}
                </div>

                {/* Recent activations */}
                <div className="mt-6 space-y-3">
                  {["Food Hall Tour", "Tap Room Challenge"].map((name) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-3"
                    >
                      <span className="text-sm text-white/80">{name}</span>
                      <span className="rounded-full bg-gold/10 px-2 py-0.5 text-xs font-medium text-gold">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── World Cup Teaser ─── */}
      <section
        id="worldcup"
        className="noise-overlay relative overflow-hidden px-6 py-24 lg:py-32"
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <PlaceImage
            src="/images/wc-hero.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-gold">
            Coming Summer 2026
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            World Cup 2026 is Coming to Atlanta
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
            The world&rsquo;s biggest event is landing in our city. Run match-day
            activations, host watch parties, and turn every game into a reason to celebrate Atlanta.
          </p>

          {/* Countdown display */}
          <div className="mx-auto mt-12 inline-flex items-center gap-6 rounded-2xl border border-white/10 bg-white/5 px-10 py-6 backdrop-blur-sm">
            <div className="text-center">
              <p className="text-5xl font-bold tabular-nums text-gold md:text-6xl">
                {daysLeft}
              </p>
              <p className="mt-1 text-sm font-medium uppercase tracking-wide text-white/50">
                Days Until Kickoff
              </p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="text-center">
              <p className="text-5xl font-bold text-white md:text-6xl">ATL</p>
              <p className="mt-1 text-sm font-medium uppercase tracking-wide text-white/50">
                Host City
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/worldcup"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy shadow-xl shadow-gold/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-dark hover:shadow-2xl"
            >
              Learn About World Cup Activations
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="noise-overlay relative bg-navy px-6 py-16 lg:py-20">
        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Newsletter */}
          <div className="mx-auto max-w-xl text-center">
            <h3 className="text-2xl font-bold text-white">Don&rsquo;t miss out</h3>
            <p className="mt-2 text-sm text-white/50">
              Get the latest activations, business tips, and World Cup updates.
            </p>
            <div className="mt-6 flex gap-3">
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50 focus:ring-1 focus:ring-gold/50"
              />
              <button
                type="button"
                className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-all duration-300 hover:bg-gold-dark"
              >
                Subscribe
              </button>
            </div>
          </div>

          <div className="my-12 h-px bg-white/10" />

          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <div className="flex items-center gap-3">
              <img src="/images/skylark-logo.svg" alt="Skylark" className="h-7 w-auto" />
              <span className="text-xs text-white/30">Made in Atlanta</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/50">
              <Link
                href="/discover"
                className="transition-colors duration-200 hover:text-gold"
              >
                Discover
              </Link>
              <Link
                href="/business"
                className="transition-colors duration-200 hover:text-gold"
              >
                For Business
              </Link>
              <Link
                href="/discover"
                className="transition-colors duration-200 hover:text-gold"
              >
                About
              </Link>
              <Link
                href="/discover"
                className="transition-colors duration-200 hover:text-gold"
              >
                Blog
              </Link>
              <Link
                href="/worldcup"
                className="transition-colors duration-200 hover:text-gold"
              >
                World Cup
              </Link>
            </div>

            <div className="text-center text-xs text-white/30 md:text-right">
              <p>@skylarknova &middot; @goskylark</p>
              <p className="mt-1">&copy; 2026 Skylark. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
