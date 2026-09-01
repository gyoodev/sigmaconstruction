'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  HardHat,
  MessageSquare,
  Eye,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Plus,
  Activity,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { MetricsCard } from '@/components/admin/MetricsCard';
import { StatusBadge } from '@/components/admin/StatusBadge';
import {
  getProjects,
  getContactMessages,
  getActivityLogs,
  getSiteSettings,
} from '@/lib/firebase/firestore';
import { Project } from '@/lib/types/project';
import { ContactMessage } from '@/lib/types/message';
import { ActivityLog } from '@/lib/types/activity';
import { SiteSettings } from '@/lib/types/settings';
import { formatDate } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

const INQUIRY_CHART_DATA = [
  { month: 'Mar', inquiries: 3, commercial: 2, residential: 1 },
  { month: 'Apr', inquiries: 5, commercial: 3, residential: 2 },
  { month: 'May', inquiries: 8, commercial: 5, residential: 3 },
  { month: 'Jun', inquiries: 6, commercial: 4, residential: 2 },
  { month: 'Jul', inquiries: 11, commercial: 7, residential: 4 },
  { month: 'Aug', inquiries: 14, commercial: 9, residential: 5 },
];

const PIE_COLORS = ['#C8A96B', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];

export default function AdminDashboardPage() {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [proj, msg, act, set] = await Promise.all([
          getProjects(),
          getContactMessages(),
          getActivityLogs(),
          getSiteSettings(),
        ]);
        setProjects(proj);
        setMessages(msg);
        setActivities(act);
        setSettings(set);
      } catch (err) {
        console.warn('Dashboard fetch notice:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const safeProjects = Array.isArray(projects) ? projects : [];
  const safeMessages = Array.isArray(messages) ? messages : [];
  const totalProjects = safeProjects.length;
  const publishedProjects = safeProjects.filter((p) => p.status === 'PUBLISHED').length;
  const draftProjects = safeProjects.filter((p) => p.status === 'DRAFT').length;
  const unreadMessages = safeMessages.filter((m) => m.status === 'NEW').length;

  // Category distribution data for chart
  const categoryData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of safeProjects) {
      const cat = p?.category || (language === 'bg' ? 'Основни' : 'General');
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [safeProjects, language]);

  return (
    <div className="space-y-8">
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-1">
          <h1 className="font-sans text-2xl sm:text-3xl font-black uppercase tracking-tight text-offwhite">
            {t.admin?.dashboard?.title || 'EXECUTIVE DASHBOARD'}
          </h1>
          <p className="font-mono text-xs text-concrete">
            {t.admin?.dashboard?.subtitle || 'Real-time analytics and management for Sigma Construction digital assets.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects/new"
            className="px-4 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'bg' ? 'НОВ ОБЕКТ' : 'NEW PROJECT'}</span>
          </Link>
          <Link
            href="/admin/messages"
            className="px-4 py-2.5 bg-charcoal hover:bg-white/10 text-offwhite border border-white/10 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-gold" />
            <span>{language === 'bg' ? `ВХОДЯЩИ (${unreadMessages})` : `INBOX (${unreadMessages})`}</span>
          </Link>
        </div>
      </div>

      {/* 6 Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricsCard
          title={t.admin?.dashboard?.totalProjects || 'TOTAL PROJECTS'}
          value={totalProjects}
          subtitle={language === 'bg' ? 'Всички обекти' : 'All structural assets'}
          icon={Building2}
          trend={language === 'bg' ? '+2 За тримесечието' : '+2 This Quarter'}
          trendPositive={true}
        />
        <MetricsCard
          title={t.admin?.dashboard?.publishedProjects || 'PUBLISHED'}
          value={publishedProjects}
          subtitle={language === 'bg' ? 'Видими в уебсайта' : 'Live on website'}
          icon={CheckCircle2}
          trend={language === 'bg' ? 'Публично достъпни' : 'Publicly visible'}
          trendPositive={true}
        />
        <MetricsCard
          title={t.admin?.dashboard?.draftProjects || 'DRAFTS / STAGING'}
          value={draftProjects}
          subtitle={language === 'bg' ? 'Непубликувани чернови' : 'Unpublished assets'}
          icon={Layers}
          trend={language === 'bg' ? 'Вътрешен преглед' : 'Internal review'}
        />
        <MetricsCard
          title={language === 'bg' ? 'ОБЩО ЗАПИТВАНИЯ' : 'TOTAL INQUIRIES'}
          value={messages.length}
          subtitle={language === 'bg' ? 'Подадени RFP форми' : 'RFP submissions'}
          icon={MessageSquare}
          trend={language === 'bg' ? '+18% спрямо миналия месец' : '+18% vs Last Mo.'}
          trendPositive={true}
        />
        <MetricsCard
          title={t.admin?.dashboard?.unreadInquiries || 'UNREAD MESSAGES'}
          value={unreadMessages}
          subtitle={language === 'bg' ? 'Чакащи обработка' : 'Needs executive review'}
          icon={Activity}
          trend={unreadMessages > 0 ? (language === 'bg' ? 'Изисква действие' : 'Requires Action') : (language === 'bg' ? 'Всички обработени' : 'All Clear')}
          trendPositive={unreadMessages === 0}
        />
        <MetricsCard
          title={language === 'bg' ? 'СТАТУС НА СИСТЕМАТА' : 'SYSTEM STATUS'}
          value={settings?.maintenanceMode ? (language === 'bg' ? 'ПРОФИЛАКТИКА' : 'MAINTENANCE') : (language === 'bg' ? 'АКТИВНА' : 'OPERATIONAL')}
          subtitle={language === 'bg' ? 'Публична достъпност' : 'Public Availability'}
          icon={Sparkles}
          trend={language === 'bg' ? '100% Онлайн' : 'Cloud 100% Up'}
          trendPositive={!settings?.maintenanceMode}
        />
      </div>

      {/* Recharts Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Inquiries Over Time Area Chart */}
        <div className="lg:col-span-8 p-6 bg-charcoal/80 border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
                {language === 'bg' ? 'АНАЛИЗ & КОНВЕРСИИ' : 'ANALYTICS & CONVERSIONS'}
              </span>
              <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
                {t.admin?.dashboard?.inquiriesTrend || 'PROJECT INQUIRIES & RFP VELOCITY (2026)'}
              </h3>
            </div>
            <span className="font-mono text-xs text-concrete">
              {language === 'bg' ? 'МЕСЕЧНА ТЕНДЕНЦИЯ' : 'MONTHLY TRAJECTORY'}
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={INQUIRY_CHART_DATA}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C8A96B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#C8A96B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#777777" fontSize={11} fontStyle="monospace" />
                <YAxis stroke="#777777" fontSize={11} fontStyle="monospace" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151515',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '0px',
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: '#F3F3F0',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  stroke="#C8A96B"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#goldGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution Pie Chart */}
        <div className="lg:col-span-4 p-6 bg-charcoal/80 border border-white/10 space-y-6 flex flex-col justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
              {language === 'bg' ? 'СТРУКТУРА НА ПОРТФОЛИОТО' : 'PORTFOLIO BREAKDOWN'}
            </span>
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite border-b border-white/10 pb-4">
              {t.admin?.dashboard?.categoryDistribution || 'PROJECTS BY CATEGORY'}
            </h3>

            <div className="h-48 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#151515',
                      borderColor: 'rgba(255,255,255,0.1)',
                      fontFamily: 'monospace',
                      fontSize: '11px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 pt-4 border-t border-white/10 font-mono text-xs">
            {categoryData.map((cat, i) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  <span className="text-concrete">{cat.name}</span>
                </div>
                <span className="text-offwhite font-bold">{cat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Column Section: Recent Projects Table & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Projects */}
        <div className="lg:col-span-7 p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
              {language === 'bg' ? 'ПОСЛЕДНИ ОБЕКТИ' : 'RECENT PROJECTS'}
            </h3>
            <Link
              href="/admin/projects"
              className="font-mono text-xs text-gold hover:underline uppercase flex items-center gap-1"
            >
              <span>{language === 'bg' ? 'Управлявай всички' : 'Manage All'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-white/10 text-concrete text-[10px] uppercase tracking-wider">
                <tr>
                  <th className="pb-3">{language === 'bg' ? 'Обект' : 'Project'}</th>
                  <th className="pb-3">{language === 'bg' ? 'Категория' : 'Category'}</th>
                  <th className="pb-3">{language === 'bg' ? 'Статус' : 'Status'}</th>
                  <th className="pb-3 text-right">{language === 'bg' ? 'Действия' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {safeProjects.slice(0, 4).map((p) => (
                  <tr key={p.id} className="hover:bg-obsidian/40 transition-colors">
                    <td className="py-3 font-sans font-bold text-offwhite">
                      <div>{p.name}</div>
                      <span className="font-mono text-[10px] text-concrete font-normal">
                        {p.projectNumber} • {p.location}
                      </span>
                    </td>
                    <td className="py-3 text-concrete">{p.category}</td>
                    <td className="py-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/admin/projects/${p.id}/edit`}
                        className="text-gold hover:underline text-[11px]"
                      >
                        {language === 'bg' ? 'Редакция →' : 'Edit →'}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Contact Messages */}
        <div className="lg:col-span-5 p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
              {t.admin?.dashboard?.recentInquiries || 'RECENT INQUIRIES'}
            </h3>
            <Link
              href="/admin/messages"
              className="font-mono text-xs text-gold hover:underline uppercase flex items-center gap-1"
            >
              <span>{t.admin?.dashboard?.viewAllInquiries || 'View Inbox'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {safeMessages.slice(0, 3).map((msg) => (
              <Link
                key={msg.id}
                href={`/admin/messages/${msg.id}`}
                className="block p-3.5 bg-obsidian/60 hover:bg-obsidian border border-white/5 hover:border-gold/40 transition-all"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans text-sm font-bold text-offwhite">{msg.name}</span>
                  <StatusBadge status={msg.status} />
                </div>
                <div className="font-mono text-[11px] text-concrete flex items-center justify-between">
                  <span>{msg.projectType} • {msg.estimatedBudget || (language === 'bg' ? 'Неуказан бюджет' : 'Unspecified')}</span>
                  <span>{formatDate(msg.createdAt)}</span>
                </div>
              </Link>
            ))}
            {safeMessages.length === 0 && (
              <p className="font-mono text-xs text-concrete py-4 text-center">
                {t.admin?.dashboard?.noInquiries || 'No incoming inquiries found.'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Audit Activity Log Feed */}
      <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-gold" />
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
              {t.admin?.dashboard?.recentActivity || 'RECENT SYSTEM AUDIT LOG'}
            </h3>
          </div>
          <Link
            href="/admin/activity-log"
            className="font-mono text-xs text-gold hover:underline uppercase flex items-center gap-1"
          >
            <span>{t.admin?.dashboard?.viewAllActivity || 'Full Audit Trail'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-white/5 font-mono text-xs">
          {activities.slice(0, 4).map((act) => (
            <div key={act.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-obsidian border border-white/10 text-gold text-[10px] font-bold">
                  {act.action}
                </span>
                <span className="text-offwhite">{act.details || act.entityName}</span>
              </div>
              <div className="text-concrete text-[11px] flex items-center gap-4">
                <span>{act.adminEmail}</span>
                <span>{formatDate(act.timestamp)}</span>
              </div>
            </div>
          ))}
          {activities.length === 0 && (
            <p className="font-mono text-xs text-concrete py-4 text-center">
              {t.admin?.dashboard?.noActivity || 'No audit logs recorded.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
