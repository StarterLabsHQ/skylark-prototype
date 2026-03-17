import { Trophy, Radio } from "lucide-react";

export default function WorldCupBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy to-navy-light p-6 sm:p-8 text-white">
      {/* Decorative circles */}
      <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gold/10" />
      <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-gold/5" />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="max-w-lg">
          <div className="flex items-center gap-2 mb-3">
            <Trophy size={20} className="text-gold" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
              FIFA World Cup 2026
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
            FIFA World Cup comes to Atlanta!
          </h2>
          <p className="mt-2 text-sm text-white/70 leading-relaxed">
            12 match-day activations live now. Earn exclusive rewards.
          </p>

          {/* Live score ticker */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs">
            <Radio size={12} className="text-atl-red animate-pulse" />
            <span className="font-medium">USA 2 - 1 WAL</span>
            <span className="text-white/50">|</span>
            <span className="text-white/60">Next: BRA vs GER Tomorrow 3pm</span>
          </div>
        </div>

        <a
          href="/world-cup"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-gold hover:bg-gold-dark text-white rounded-xl transition-colors shrink-0"
        >
          Explore World Cup Hub
        </a>
      </div>
    </div>
  );
}
