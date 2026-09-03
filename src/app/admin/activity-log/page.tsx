'use client';

import React, { useEffect, useState } from 'react';
import { getActivityLogs } from '@/lib/firebase/firestore';
import { ActivityLog } from '@/lib/types/activity';
import { formatDateTime } from '@/lib/utils';
import { History, ShieldCheck, Filter, Search, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminActivityLogPage() {
  const { language } = useLanguage();
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadLogs = async () => {
    setIsRefreshing(true);
    try {
      const data = await getActivityLogs();
      setLogs(data);
    } catch (err) {
      console.warn('Activity log fetch notice:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const filteredLogs = logs.filter((log) => {
    const s = searchTerm.toLowerCase();
    const matchesSearch =
      (log.entityName && log.entityName.toLowerCase().includes(s)) ||
      (log.details && log.details.toLowerCase().includes(s)) ||
      (log.adminEmail && log.adminEmail.toLowerCase().includes(s)) ||
      (log.adminUid && log.adminUid.toLowerCase().includes(s));
    const matchesAction = actionFilter === 'ALL' || log.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-6 pb-20 max-w-7xl mx-auto animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl sm:text-3xl font-black uppercase tracking-tight text-offwhite">
            {language === 'bg' ? 'СИСТЕМЕН ОДИТЕН ЖУРНАЛ' : 'SECURITY & AUDIT ACTIVITY LOG'}
          </h1>
          <p className="font-mono text-xs text-concrete mt-1">
            {language === 'bg'
              ? 'Хронологичен регистър на всички администраторски действия, публикации и редакции в реално време.'
              : 'Immutable chronological ledger of all administrative CMS actions, user identities, and publishing events.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadLogs}
            disabled={isRefreshing}
            className="px-3.5 py-2 bg-obsidian hover:bg-white/10 border border-white/10 text-concrete hover:text-offwhite font-mono text-xs flex items-center gap-2 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-gold' : ''}`} />
            <span>{isRefreshing ? (language === 'bg' ? 'Опресняване...' : 'Refreshing...') : (language === 'bg' ? 'Опресни' : 'Refresh')}</span>
          </button>

          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-950/40 px-3.5 py-2 border border-emerald-800/40">
            <ShieldCheck className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>{language === 'bg' ? 'ОДИТЕН РЕГИСТЪР: АКТИВЕН' : 'AUDIT LEDGER ACTIVE'}</span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 bg-charcoal/80 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 backdrop-blur-md">
        <div className="relative sm:col-span-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              language === 'bg'
                ? 'Търсене по администратор, обект или детайли...'
                : 'Search by administrator name, email, target entity or details...'
            }
            className="w-full bg-obsidian border border-white/10 p-2.5 pl-9 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
          />
          <Search className="w-4 h-4 text-concrete absolute left-3 top-3" />
        </div>

        <div>
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
          >
            <option value="ALL">{language === 'bg' ? 'ВСИЧКИ ДЕЙСТВИЯ' : 'ALL ACTIONS'}</option>
            <option value="PROJECT_CREATED">PROJECT_CREATED</option>
            <option value="PROJECT_UPDATED">PROJECT_UPDATED</option>
            <option value="PROJECT_PUBLISHED">PROJECT_PUBLISHED</option>
            <option value="PROJECT_DELETED">PROJECT_DELETED</option>
            <option value="SERVICE_CREATED">SERVICE_CREATED</option>
            <option value="SERVICE_UPDATED">SERVICE_UPDATED</option>
            <option value="SERVICE_DELETED">SERVICE_DELETED</option>
            <option value="MESSAGE_STATUS_CHANGED">MESSAGE_STATUS_CHANGED</option>
            <option value="CONTENT_UPDATED">CONTENT_UPDATED</option>
            <option value="SETTINGS_UPDATED">SETTINGS_UPDATED</option>
            <option value="MEDIA_UPLOADED">MEDIA_UPLOADED</option>
          </select>
        </div>
      </div>

      {/* Activity Table with Full Responsive Horizontal Scroll */}
      <div className="bg-charcoal/80 border border-white/10 shadow-2xl backdrop-blur-md overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[760px] text-left font-mono text-xs divide-y divide-white/5">
            <thead className="bg-obsidian/80 border-b border-white/10 text-concrete text-[10px] uppercase tracking-wider">
              <tr>
                <th className="p-4 w-44">{language === 'bg' ? 'Действие' : 'Action'}</th>
                <th className="p-4 w-52">{language === 'bg' ? 'Обект / Цел' : 'Entity / Target'}</th>
                <th className="p-4">{language === 'bg' ? 'Детайли на записа' : 'Audit Details'}</th>
                <th className="p-4 w-60">{language === 'bg' ? 'Администратор' : 'Administrator'}</th>
                <th className="p-4 text-right w-44">{language === 'bg' ? 'Дата / Час' : 'Timestamp'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-concrete space-y-2">
                    <History className="w-8 h-8 mx-auto text-concrete/40" />
                    <div>{language === 'bg' ? 'НЯМА НАМЕРЕНИ ЗАПИСИ' : 'NO ACTIVITY LOGS RECORDED'}</div>
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-obsidian/40 transition-colors">
                    <td className="p-4">
                      <span className="inline-flex items-center px-2 py-0.5 bg-obsidian border border-gold/30 text-gold text-[10px] font-bold">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 text-offwhite font-sans font-bold">
                      {log.entityName || log.entityId || log.entityType}
                    </td>
                    <td className="p-4 text-concrete font-sans text-xs max-w-sm">
                      {log.details || '—'}
                    </td>
                    <td className="p-4 text-offwhite text-[11px]">
                      <div className="font-semibold text-gold">{log.adminEmail}</div>
                    </td>
                    <td className="p-4 text-right text-concrete text-[11px] whitespace-nowrap">
                      {formatDateTime(log.timestamp)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
