import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
}

export default function StatCard({ label, value, trend, trendUp }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 border border-warm-gray-dark">
      <p className="text-2xl font-bold text-navy">{value}</p>
      <p className="mt-1 text-sm text-text-secondary">{label}</p>
      {trend && (
        <div
          className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
            trendUp ? "text-emerald" : "text-atl-red"
          }`}
        >
          {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {trend}
        </div>
      )}
    </div>
  );
}
