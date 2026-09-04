import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  trendPositive?: boolean;
}

export function MetricsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendPositive = true,
}: MetricsCardProps) {
  const isStringValue = typeof value === 'string';
  const isLongText = isStringValue && value.length > 5;

  return (
    <div className="p-4 sm:p-5 bg-charcoal/80 border border-white/10 relative overflow-hidden group hover:border-gold/40 transition-all flex flex-col justify-between min-w-0 shadow-lg">
      {/* Top Header: Title & Icon */}
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span className="font-mono text-[11px] xl:text-xs text-concrete uppercase tracking-wider font-semibold truncate">
          {title}
        </span>
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-obsidian border border-white/10 flex items-center justify-center text-gold shrink-0">
          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      </div>

      {/* Middle: Value & Subtitle */}
      <div className="mt-3 sm:mt-4 min-w-0">
        {isLongText ? (
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                trendPositive
                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] animate-pulse'
                  : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]'
              }`}
            />
            <div
              className="font-sans text-sm sm:text-base xl:text-lg font-black uppercase tracking-tight text-offwhite truncate"
              title={value}
            >
              {value}
            </div>
          </div>
        ) : (
          <div className="font-sans text-2xl sm:text-3xl font-black uppercase tracking-tight text-offwhite truncate">
            {value}
          </div>
        )}

        {subtitle && (
          <p className="font-mono text-[11px] text-concrete mt-1 truncate" title={subtitle}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom: Trend & Live Tag */}
      {trend && (
        <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono gap-1 shrink-0">
          <span
            className={`truncate font-medium ${
              trendPositive ? 'text-emerald-400' : 'text-amber-400'
            }`}
            title={trend}
          >
            {trend}
          </span>
          <span className="text-concrete/60 shrink-0 font-bold uppercase tracking-wider text-[9px]">
            LIVE METRIC
          </span>
        </div>
      )}
    </div>
  );
}
