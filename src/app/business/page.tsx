import {
  Users,
  TrendingUp,
  TrendingDown,
  UserPlus,
  DollarSign,
  CircleCheck,
  Plus,
  Bell,
  Settings,
  ChevronRight,
  Search,
  MapPin,
  Target,
  Camera,
  Star,
  Share2,
  Instagram,
  Download,
  ArrowRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  {
    label: "Total Participants",
    value: "234",
    change: "+18%",
    up: true,
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    sparkline: "M0,28 L12,22 L24,24 L36,14 L48,8",
    sparkColor: "#3B82F6",
  },
  {
    label: "Completion Rate",
    value: "72%",
    change: "+5%",
    up: true,
    icon: CircleCheck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    sparkline: "M0,26 L12,24 L24,20 L36,16 L48,10",
    sparkColor: "#10B981",
  },
  {
    label: "New Followers",
    value: "156",
    change: "+23%",
    up: true,
    icon: UserPlus,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    sparkline: "M0,30 L12,26 L24,18 L36,20 L48,6",
    sparkColor: "#8B5CF6",
  },
  {
    label: "Cost Per Engagement",
    value: "$1.07",
    change: "-12%",
    up: false,
    icon: DollarSign,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    sparkline: "M0,8 L12,14 L24,18 L36,22 L48,28",
    sparkColor: "#F59E0B",
  },
];

const funnelSteps = [
  { label: "Viewed Campaign", value: 890 },
  { label: "Started", value: 456 },
  { label: "Completed 1+ Task", value: 389 },
  { label: "Completed All", value: 234 },
  { label: "Claimed Reward", value: 198 },
];

const campaigns = [
  {
    name: "Food Hall Tour",
    status: "Live",
    statusBg: "bg-emerald-50",
    statusText: "text-emerald-700",
    statusDot: "bg-emerald-500",
    participants: "234/300",
    rate: "72%",
    reward: "$25 gc",
    roi: "4.2x",
    roiHighlight: false,
  },
  {
    name: "Market Crawl",
    status: "Live",
    statusBg: "bg-emerald-50",
    statusText: "text-emerald-700",
    statusDot: "bg-emerald-500",
    participants: "89/200",
    rate: "45%",
    reward: "Tote bag",
    roi: "3.1x",
    roiHighlight: false,
  },
  {
    name: "Review & Win",
    status: "Ended",
    statusBg: "bg-gray-100",
    statusText: "text-gray-600",
    statusDot: "bg-gray-400",
    participants: "312/500",
    rate: "62%",
    reward: "10% off",
    roi: "6.8x",
    roiHighlight: true,
  },
  {
    name: "Summer Fest",
    status: "Draft",
    statusBg: "bg-amber-50",
    statusText: "text-amber-700",
    statusDot: "bg-amber-400",
    participants: "--",
    rate: "--",
    reward: "--",
    roi: "--",
    roiHighlight: false,
  },
];

const neighborhoods = [
  { name: "Inman Park", pct: 34 },
  { name: "Midtown", pct: 22 },
  { name: "Old Fourth Ward", pct: 18 },
  { name: "East ATL", pct: 12 },
  { name: "Other", pct: 14 },
];

const challengeIcons: Record<string, typeof Target> = {
  "Visit Location": MapPin,
  "Follow Instagram": Instagram,
  "Upload Photo": Camera,
  "Google Review": Star,
  "Share Social": Share2,
};

const challengeCompletion = [
  { name: "Visit Location", pct: 92 },
  { name: "Follow Instagram", pct: 78 },
  { name: "Upload Photo", pct: 61 },
  { name: "Google Review", pct: 45 },
  { name: "Share Social", pct: 38 },
];

/* ------------------------------------------------------------------ */
/*  Tiny sparkline component (SVG)                                     */
/* ------------------------------------------------------------------ */

function Sparkline({ path, color }: { path: string; color: string }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      className="w-20 h-9"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <path
        d={`${path} L48,36 L0,36 Z`}
        fill={`url(#grad-${color})`}
      />
      {/* Line */}
      <path
        d={path}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function BusinessPage() {
  const maxFunnel = funnelSteps[0].value;

  return (
    <div className="min-h-screen bg-warm-gray">
      {/* ── Top bar ─────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-navy to-navy-light sticky top-0 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            {/* Left: brand + breadcrumb */}
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                
                <span className="flex items-center gap-3">
                  <img src="/images/skylark-logo.svg" alt="Skylark" className="h-7 w-auto" />
                  <span className="text-white/60 font-normal text-sm">for Business</span>
                </span>
              </div>
              <span className="hidden sm:flex items-center gap-1.5 text-xs text-white/50">
                Dashboard
                <ChevronRight className="h-3 w-3" />
                <span className="text-white/80">Analytics</span>
              </span>
            </div>

            {/* Right: actions + avatar */}
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Bell className="h-[18px] w-[18px] text-white/70" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold ring-2 ring-navy" />
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Settings className="h-[18px] w-[18px] text-white/70" />
              </button>
              <div className="ml-1 h-8 w-8 rounded-full bg-gold flex items-center justify-center text-navy text-sm font-bold select-none">
                K
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* ── Welcome ───────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h1 className="text-2xl font-bold text-navy">
              Welcome back, Krog Street Market
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Here&rsquo;s how your campaigns are performing this week
            </p>
          </div>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-dark text-white font-semibold rounded-full shadow-md shadow-gold/20 transition-all hover:shadow-lg hover:shadow-gold/30 active:scale-[0.98]">
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Create Campaign
          </button>
        </div>

        {/* ── Stat Cards ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {stats.map((s) => {
            const Icon = s.icon;
            /* Cost going down is good, so both "up" and "not up with negative change" should be green */
            const isPositive = s.up || s.change.startsWith("-");
            return (
              <div
                key={s.label}
                className="bg-white rounded-2xl p-5 shadow-sm border border-warm-gray-dark/30 hover:shadow-md hover:border-warm-gray-dark/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`h-11 w-11 rounded-xl ${s.iconBg} flex items-center justify-center`}
                  >
                    <Icon className={`h-5 w-5 ${s.iconColor}`} />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                      isPositive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {s.up ? (
                      <TrendingUp className="h-3.5 w-3.5" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5" />
                    )}
                    {s.change}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-navy leading-none">
                      {s.value}
                    </p>
                    <p className="text-[13px] text-text-secondary mt-1.5">
                      {s.label}
                    </p>
                  </div>
                  <Sparkline path={s.sparkline} color={s.sparkColor} />
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Engagement Funnel ──────────────────────────────────── */}
        <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-warm-gray-dark/30 hover:shadow-md transition-shadow mb-12 overflow-hidden">
          {/* Subtle dot pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle, var(--color-navy) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="relative">
            <h2 className="text-lg font-bold text-navy mb-1">
              Engagement Funnel
            </h2>
            <p className="text-sm text-text-secondary mb-8">
              Conversion through each campaign stage
            </p>
            <div className="space-y-3">
              {funnelSteps.map((step, i) => {
                const widthPct = (step.value / maxFunnel) * 100;
                /* Conversion rate from previous step */
                const conversionPct =
                  i > 0
                    ? Math.round(
                        (step.value / funnelSteps[i - 1].value) * 100
                      )
                    : null;
                const showLabelInside = widthPct > 35;

                return (
                  <div key={step.label}>
                    {/* Conversion annotation */}
                    {conversionPct !== null && (
                      <div
                        className="flex items-center mb-1.5 ml-0 sm:ml-48"
                        style={{ paddingLeft: `${Math.max(widthPct / 2, 4)}%` }}
                      >
                        <span className="text-[11px] font-medium text-text-muted">
                          {conversionPct}% conversion
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-4">
                      {/* Label outside (always visible on left for mobile, hidden on desktop if inside) */}
                      <span
                        className={`text-sm text-text-secondary w-32 sm:w-48 flex-shrink-0 text-right ${
                          showLabelInside ? "hidden sm:block" : ""
                        }`}
                      >
                        {step.label}
                      </span>
                      <div className="flex-1 flex items-center gap-3">
                        <div className="flex-1 relative">
                          <div
                            className="h-10 rounded-xl bg-navy flex items-center overflow-hidden transition-all"
                            style={{
                              width: `${widthPct}%`,
                              opacity: 1 - i * 0.12,
                            }}
                          >
                            {showLabelInside && (
                              <span className="text-white text-sm font-medium pl-4 whitespace-nowrap">
                                {step.label}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-sm font-bold text-navy w-14 text-right tabular-nums">
                          {step.value.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Campaign Performance ───────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm border border-warm-gray-dark/30 hover:shadow-md transition-shadow mb-12 overflow-hidden">
          <div className="p-6 sm:p-8 pb-0 sm:pb-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="text-lg font-bold text-navy">
                  Campaign Performance
                </h2>
                <p className="text-sm text-text-secondary mt-0.5">
                  {campaigns.length} campaigns tracked
                </p>
              </div>
              {/* Search / filter bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search campaigns..."
                  className="w-full sm:w-64 pl-9 pr-4 py-2 text-sm rounded-xl border border-warm-gray-dark bg-warm-gray focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-all placeholder:text-text-muted"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10">
                <tr className="bg-warm-gray border-b border-warm-gray-dark">
                  <th className="text-left font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 sm:px-8 py-3">
                    Campaign
                  </th>
                  <th className="text-left font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 py-3">
                    Status
                  </th>
                  <th className="text-left font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 py-3">
                    Participants
                  </th>
                  <th className="text-left font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 py-3">
                    Rate
                  </th>
                  <th className="text-left font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 py-3">
                    Reward
                  </th>
                  <th className="text-left font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 py-3">
                    ROI
                  </th>
                  <th className="text-right font-semibold text-text-secondary text-xs uppercase tracking-wider px-6 sm:px-8 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-gray-dark/40">
                {campaigns.map((c) => (
                  <tr
                    key={c.name}
                    className="bg-white hover:bg-warm-gray/60 transition-colors"
                  >
                    <td className="px-6 sm:px-8 py-4 font-semibold text-navy whitespace-nowrap">
                      {c.name}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${c.statusBg} ${c.statusText}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${c.statusDot}`}
                        />
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-text-secondary tabular-nums">
                      {c.participants}
                    </td>
                    <td className="px-6 py-4 text-text-secondary tabular-nums">
                      {c.rate}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {c.reward}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`tabular-nums font-semibold ${
                          c.roiHighlight
                            ? "text-gold-dark"
                            : "text-navy"
                        }`}
                      >
                        {c.roiHighlight && c.roi !== "--" ? (
                          <span className="font-bold text-gold-dark">
                            {c.roi}
                          </span>
                        ) : (
                          c.roi
                        )}
                      </span>
                    </td>
                    <td className="px-6 sm:px-8 py-4 text-right">
                      <a
                        href="/activation"
                        className="text-sm font-medium text-gold-dark hover:text-gold transition-colors hover:underline underline-offset-2"
                      >
                        View
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Audience Insights ──────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Top Neighborhoods */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-warm-gray-dark/30 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold text-navy">
                Top Neighborhoods
              </h2>
            </div>
            <p className="text-sm text-text-secondary mb-6">
              Where your participants are located
            </p>
            <div className="space-y-5">
              {neighborhoods.map((n) => (
                <div key={n.name}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="flex items-center gap-2 text-text-primary font-medium">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      {n.name}
                    </span>
                    {n.pct <= 30 && (
                      <span className="font-semibold text-navy tabular-nums">
                        {n.pct}%
                      </span>
                    )}
                  </div>
                  <div className="h-6 bg-warm-gray rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-gold-dark flex items-center justify-end pr-3 transition-all"
                      style={{ width: `${Math.max(n.pct, 8)}%` }}
                    >
                      {n.pct > 30 && (
                        <span className="text-[11px] font-bold text-white">
                          {n.pct}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenge Completion */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-warm-gray-dark/30 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold text-navy">
                Challenge Completion
              </h2>
            </div>
            <p className="text-sm text-text-secondary mb-6">
              Task completion rates across campaigns
            </p>
            <div className="space-y-5">
              {challengeCompletion.map((c) => {
                const CIcon = challengeIcons[c.name] || Target;
                return (
                  <div key={c.name}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="flex items-center gap-2 text-text-primary font-medium">
                        <CIcon className="h-3.5 w-3.5 text-navy-light" />
                        {c.name}
                      </span>
                      {c.pct <= 30 && (
                        <span className="font-semibold text-navy tabular-nums">
                          {c.pct}%
                        </span>
                      )}
                    </div>
                    <div className="h-6 bg-warm-gray rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-navy to-navy-light flex items-center justify-end pr-3 transition-all"
                        style={{ width: `${Math.max(c.pct, 8)}%` }}
                      >
                        {c.pct > 30 && (
                          <span className="text-[11px] font-bold text-white">
                            {c.pct}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Quick Actions ──────────────────────────────────────── */}
        <div className="mb-12">
          <h2 className="text-lg font-bold text-navy mb-5">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Create New Campaign */}
            <button className="group flex items-center gap-4 rounded-2xl bg-gold p-5 shadow-sm hover:shadow-md hover:bg-gold-dark transition-all active:scale-[0.98]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                <Plus className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">
                  Create New Campaign
                </p>
                <p className="text-sm text-white/70">
                  Launch your next challenge
                </p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Export Report */}
            <button className="group flex items-center gap-4 rounded-2xl bg-white border border-warm-gray-dark p-5 shadow-sm hover:shadow-md hover:border-navy/20 transition-all active:scale-[0.98]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5">
                <Download className="h-5 w-5 text-navy" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-navy">Export Report</p>
                <p className="text-sm text-text-secondary">
                  Download as CSV or PDF
                </p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-text-muted group-hover:text-navy group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Share Results */}
            <button className="group flex items-center gap-4 rounded-2xl bg-white border border-warm-gray-dark p-5 shadow-sm hover:shadow-md hover:border-navy/20 transition-all active:scale-[0.98]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5">
                <Share2 className="h-5 w-5 text-navy" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-navy">Share Results</p>
                <p className="text-sm text-text-secondary">
                  Send to your team
                </p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-text-muted group-hover:text-navy group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
