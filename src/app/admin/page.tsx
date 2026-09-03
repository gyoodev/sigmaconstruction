'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
  FileText,
  ShieldCheck,
  Compass,
  Cpu,
  RefreshCw,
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
  getServices,
} from '@/lib/firebase/firestore';
import { Project } from '@/lib/types/project';
import { Service } from '@/lib/types/service';
import { ContactMessage } from '@/lib/types/message';
import { ActivityLog } from '@/lib/types/activity';
import { SiteSettings } from '@/lib/types/settings';
import { formatDate } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

const INQUIRY_CHART_DATA = [
  { month: 'Mar', inquiries: 4, commercial: 2, residential: 2 },
  { month: 'Apr', inquiries: 6, commercial: 4, residential: 2 },
  { month: 'May', inquiries: 9, commercial: 6, residential: 3 },
  { month: 'Jun', inquiries: 8, commercial: 5, residential: 3 },
  { month: 'Jul', inquiries: 13, commercial: 8, residential: 5 },
  { month: 'Aug', inquiries: 17, commercial: 11, residential: 6 },
];

const PIE_COLORS = ['#C8A96B', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];

export default function AdminDashboardPage() {
  const { t, language } = useLanguage();
  const { adminProfile, user } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadData = async () => {
    setIsRefreshing(true);
    try {
      const [proj, srv, msg, act, set] = await Promise.all([
        getProjects(),
        getServices(),
        getContactMessages(),
        getActivityLogs(),
        getSiteSettings(),
      ]);
      setProjects(proj);
      setServices(srv);
      setMessages(msg);
      setActivities(act);
      setSettings(set);
    } catch (err) {
      console.warn('Dashboard fetch notice:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const safeProjects = Array.isArray(projects) ? projects : [];
  const safeServices = Array.isArray(services) ? services : [];
  const safeMessages = Array.isArray(messages) ? messages : [];
  const safeActivities = Array.isArray(activities) ? activities : [];

  const totalProjects = safeProjects.length;
  const publishedProjects = safeProjects.filter((p) => p.status === 'PUBLISHED').length;
  const draftProjects = safeProjects.filter((p) => p.status === 'DRAFT').length;
  const totalServices = safeServices.length;
  const unreadMessages = safeMessages.filter((m) => m.status === 'NEW').length;

  const username =
    adminProfile?.displayName ||
    user?.displayName ||
    (user?.email ? user.email.split('@')[0] : 'Admin');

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
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Hero Executive Command Bar */}
      <div className="p-6 sm:p-8 bg-charcoal/90 border border-white/10 relative overflow-hidden backdrop-blur-xl shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-gold uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-gold/10 border border-gold/30">
                <ShieldCheck className="w-3 h-3 text-gold animate-pulse" />
                {language === 'bg' ? 'ГЛАВНО УПРАВЛЕНИЕ' : 'EXECUTIVE CONTROL'}
              </span>
              <span className="text-concrete">•</span>
              <span className="text-concrete">
                {language === 'bg' ? 'СИГМА СТРОИТЕЛСТВО CMS 2026' : 'SIGMA CONSTRUCTION CMS 2026'}
              </span>
            </div>

            <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-offwhite">
              {language === 'bg' ? `ДОБРЕ ДОШЛИ, ${username.toUpperCase()}` : `WELCOME, ${username.toUpperCase()}`}
            </h1>

            <p className="font-mono text-xs text-concrete max-w-2xl">
              {language === 'bg'
                ? 'Централизирано управление на архитектурни проекти, строителни услуги, цифрово съдържание и клиентски запитвания в реално време.'
                : 'Centralized management of structural assets, engineering disciplines, digital content, and real-time client proposals.'}
            </p>
          </div>

          {/* Action Command Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={loadData}
              disabled={isRefreshing}
              className="px-4 py-2.5 bg-obsidian hover:bg-white/10 text-concrete hover:text-offwhite border border-white/10 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              title="Refresh Firestore data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-gold' : ''}`} />
              <span>{isRefreshing ? (language === 'bg' ? 'Синхронизиране...' : 'Syncing...') : (language === 'bg' ? 'Опресни' : 'Refresh')}</span>
            </button>

            <Link
              href="/admin/projects/new"
              className="px-4 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-gold/20 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'bg' ? '+ Нов Обект' : '+ New Project'}</span>
            </Link>

            <Link
              href="/admin/services/new"
              className="px-4 py-2.5 bg-charcoal hover:bg-white/10 text-offwhite border border-white/15 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
            >
              <HardHat className="w-4 h-4 text-gold" />
              <span>{language === 'bg' ? '+ Услуга' : '+ Service'}</span>
            </Link>

            <Link
              href="/admin/messages"
              className="px-4 py-2.5 bg-charcoal hover:bg-white/10 text-offwhite border border-white/15 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2 relative"
            >
              <MessageSquare className="w-4 h-4 text-gold" />
              <span>{language === 'bg' ? 'Входящи' : 'Inbox'}</span>
              {unreadMessages > 0 && (
                <span className="px-1.5 py-0.2 bg-gold text-obsidian rounded-full text-[10px] font-bold font-mono">
                  {unreadMessages}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Grid (6 KPI Bento Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricsCard
          title={t.admin?.dashboard?.totalProjects || 'TOTAL PROJECTS'}
          value={totalProjects}
          subtitle={language === 'bg' ? 'Всички обекти в базата' : 'All structural assets'}
          icon={Building2}
          trend={language === 'bg' ? '+2 За тримесечието' : '+2 This Quarter'}
          trendPositive={true}
        />
        <MetricsCard
          title={t.admin?.dashboard?.publishedProjects || 'PUBLISHED'}
          value={publishedProjects}
          subtitle={language === 'bg' ? 'Публично достъпни' : 'Live on website'}
          icon={CheckCircle2}
          trend={language === 'bg' ? 'Активни онлайн' : 'Publicly visible'}
          trendPositive={true}
        />
        <MetricsCard
          title={t.admin?.dashboard?.draftProjects || 'DRAFTS / STAGING'}
          value={draftProjects}
          subtitle={language === 'bg' ? 'Вътрешен преглед' : 'Unpublished assets'}
          icon={Layers}
          trend={language === 'bg' ? 'Чернови за редакция' : 'Internal review'}
        />
        <MetricsCard
          title={language === 'bg' ? 'ДИСЦИПЛИНИ' : 'SERVICES'}
          value={totalServices}
          subtitle={language === 'bg' ? 'Строителни услуги' : 'Engineering capabilities'}
          icon={HardHat}
          trend={language === 'bg' ? '100% Покритие' : 'LOD 400 Standards'}
          trendPositive={true}
        />
        <MetricsCard
          title={t.admin?.dashboard?.unreadInquiries || 'UNREAD MESSAGES'}
          value={unreadMessages}
          subtitle={language === 'bg' ? 'Клиентски запитвания' : 'Needs executive review'}
          icon={Activity}
          trend={unreadMessages > 0 ? (language === 'bg' ? 'Изисква действие' : 'Requires Action') : (language === 'bg' ? 'Всички обработени' : 'All Clear')}
          trendPositive={unreadMessages === 0}
        />
        <MetricsCard
          title={language === 'bg' ? 'СТАТУС НА СИСТЕМАТА' : 'SYSTEM STATUS'}
          value={settings?.maintenanceMode ? (language === 'bg' ? 'ПРОФИЛАКТИКА' : 'MAINTENANCE') : (language === 'bg' ? 'АКТИВНА' : 'OPERATIONAL')}
          subtitle={language === 'bg' ? 'Облачна достъпност' : 'Public Availability'}
          icon={Sparkles}
          trend={language === 'bg' ? '100% Онлайн' : 'Cloud 100% Up'}
          trendPositive={!settings?.maintenanceMode}
        />
      </div>

      {/* 3. Recharts Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inquiries Over Time Area Chart */}
        <div className="lg:col-span-8 p-6 bg-charcoal/80 border border-white/10 space-y-6 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
                {language === 'bg' ? 'АНАЛИЗ & ДИНАМИКА НА ЗАПИТВАНИЯТА' : 'ANALYTICS & CONVERSIONS'}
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

        {/* Category Breakdown Pie Chart */}
        <div className="lg:col-span-4 p-6 bg-charcoal/80 border border-white/10 space-y-6 flex flex-col justify-between backdrop-blur-md">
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

      {/* 4. Two Column Section: Recent Projects & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Projects Table */}
        <div className="lg:col-span-7 p-6 bg-charcoal/80 border border-white/10 space-y-4 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
                {language === 'bg' ? 'СТРОИТЕЛНИ АКТИВИ' : 'PORTFOLIO ASSETS'}
              </span>
              <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
                {language === 'bg' ? 'ПОСЛЕДНИ ОБЕКТИ' : 'RECENT PROJECTS'}
              </h3>
            </div>
            <Link
              href="/admin/projects"
              className="font-mono text-xs text-gold hover:underline uppercase flex items-center gap-1"
            >
              <span>{language === 'bg' ? 'Всички Обекти' : 'Manage All'}</span>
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
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-8 bg-obsidian border border-white/10 overflow-hidden flex-shrink-0">
                          <Image src={p.mainImage} alt="" fill className="object-cover" />
                        </div>
                        <div>
                          <div>{p.name}</div>
                          <span className="font-mono text-[10px] text-concrete font-normal">
                            {p.projectNumber} • {p.location}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-concrete">{p.category}</td>
                    <td className="py-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/projects/${p.slug}`}
                          target="_blank"
                          title="Live Preview"
                          className="p-1 hover:text-gold text-concrete transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/admin/projects/${p.id}/edit`}
                          className="text-gold hover:underline text-[11px] font-mono"
                        >
                          {language === 'bg' ? 'Редакция →' : 'Edit →'}
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Contact Messages */}
        <div className="lg:col-span-5 p-6 bg-charcoal/80 border border-white/10 space-y-4 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
                {language === 'bg' ? 'КОМУНИКАЦИЯ' : 'COMMUNICATIONS'}
              </span>
              <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
                {t.admin?.dashboard?.recentInquiries || 'RECENT INQUIRIES'}
              </h3>
            </div>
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
                  <span>{msg.projectType} • {msg.estimatedBudget || (language === 'bg' ? 'Неуказан' : 'Unspecified')}</span>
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

      {/* 5. Live System Audit Trail */}
      <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-gold" />
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
                {language === 'bg' ? 'СИСТЕМНА СИГУРНОСТ' : 'SECURITY & TRACEABILITY'}
              </span>
              <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-offwhite">
                {t.admin?.dashboard?.recentActivity || 'RECENT SYSTEM AUDIT LOG'}
              </h3>
            </div>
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
          {safeActivities.slice(0, 4).map((act) => (
            <div key={act.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-obsidian/30 transition-colors px-2">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-obsidian border border-gold/30 text-gold text-[10px] font-bold">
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
          {safeActivities.length === 0 && (
            <p className="font-mono text-xs text-concrete py-4 text-center">
              {t.admin?.dashboard?.noActivity || 'No audit logs recorded.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
