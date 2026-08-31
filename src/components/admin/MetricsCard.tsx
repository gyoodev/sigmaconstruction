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
  trendPositive,
}: MetricsCardProps) {
  return (
    <div className="p-6 bg-charcoal/80 border border-white/10 relative overflow-hidden group hover:border-gold/40 transition-colors">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-concrete uppercase tracking-wider">{title}</span>
        <div className="w-8 h-8 bg-obsidian border border-white/10 flex items-center justify-center text-gold">
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="mt-4">
        <div className="font-sans text-3xl font-black uppercase tracking-tight text-offwhite">
          {value}
        </div>
        {subtitle && (
          <p className="font-mono text-xs text-concrete mt-1">{subtitle}</p>
        )}
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
          <span className={trendPositive ? 'text-emerald-400' : 'text-amber-400'}>{trend}</span>
          <span className="text-concrete">LIVE METRIC</span>
        </div>
      )}
    </div>
  );
}
