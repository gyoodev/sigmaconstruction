import React from 'react';
import { ProjectStatus } from '@/lib/types/project';
import { MessageStatus } from '@/lib/types/message';

interface StatusBadgeProps {
  status: ProjectStatus | MessageStatus | string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let colorStyles = 'bg-charcoal text-concrete border-white/10';

  switch (status) {
    case 'PUBLISHED':
      colorStyles = 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60';
      break;
    case 'DRAFT':
      colorStyles = 'bg-amber-950/60 text-amber-400 border-amber-800/60';
      break;
    case 'ARCHIVED':
      colorStyles = 'bg-zinc-800/60 text-zinc-400 border-zinc-700/60';
      break;
    case 'NEW':
      colorStyles = 'bg-gold/15 text-gold border-gold/40 font-bold';
      break;
    case 'READ':
      colorStyles = 'bg-blue-950/60 text-blue-400 border-blue-800/60';
      break;
    case 'IN_PROGRESS':
      colorStyles = 'bg-purple-950/60 text-purple-400 border-purple-800/60';
      break;
    case 'REPLIED':
      colorStyles = 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60';
      break;
    default:
      colorStyles = 'bg-charcoal text-offwhite border-white/10';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider border ${colorStyles}`}
    >
      {status}
    </span>
  );
}
