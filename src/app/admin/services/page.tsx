'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  HardHat,
} from 'lucide-react';
import {
  getServices,
  updateService,
  deleteService,
} from '@/lib/firebase/firestore';
import { Service } from '@/lib/types/service';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminServicesPage() {
  const { t, language } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const data = await getServices();
      setServices(data);
    } catch (err) {
      console.warn('Services fetch notice:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleTogglePublish = async (id: string, current: boolean) => {
    try {
      await updateService(id, { published: !current });
      setServices((prev) =>
        prev.map((s) => (s.id === id ? { ...s, published: !current } : s))
      );
      showToast(t.admin?.services?.statusUpdated || `Service ${!current ? 'published' : 'unpublished'}`);
    } catch {
      alert('Failed to update service status');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    const confirmMsg = language === 'bg'
      ? `Сигурни ли сте, че искате да изтриете услуга "${name}"?`
      : `Are you sure you want to delete service "${name}"?`;
    if (confirm(confirmMsg)) {
      try {
        await deleteService(id);
        setServices((prev) => prev.filter((s) => s.id !== id));
        showToast(t.admin?.services?.deletedSuccess || 'Service deleted');
      } catch {
        alert('Failed to delete service');
      }
    }
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toastMessage}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            {t.admin?.services?.title || 'SERVICES & DISCIPLINES MANAGEMENT'}
          </h1>
          <p className="font-mono text-xs text-concrete">
            {t.admin?.services?.subtitle || 'Manage construction services, engineering capabilities, and icon selections.'}
          </p>
        </div>

        <Link
          href="/admin/services/new"
          className="px-5 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{t.admin?.services?.addBtn || 'ADD SERVICE'}</span>
        </Link>
      </div>

      <div className="bg-charcoal/80 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[720px] text-left font-mono text-xs">
            <thead className="bg-obsidian/80 border-b border-white/10 text-concrete text-[10px] uppercase tracking-wider">
              <tr>
                <th className="p-4">{t.admin?.services?.colNumber || 'Number'}</th>
                <th className="p-4">{t.admin?.services?.colName || 'Service Name'}</th>
                <th className="p-4">{t.admin?.services?.colIcon || 'Icon'}</th>
                <th className="p-4">{t.admin?.services?.colStatus || 'Status'}</th>
                <th className="p-4 text-right">{t.admin?.services?.colActions || 'Actions'}</th>
              </tr>
            </thead>
          <tbody className="divide-y divide-white/5">
            {services.map((srv) => (
              <tr key={srv.id} className="hover:bg-obsidian/40 transition-colors">
                <td className="p-4 font-bold text-gold">{srv.number}</td>
                <td className="p-4">
                  <div className="font-sans font-bold text-sm text-offwhite">{srv.name}</div>
                  <div className="font-sans text-xs text-concrete truncate max-w-md mt-0.5">
                    {srv.description}
                  </div>
                </td>
                <td className="p-4 text-concrete">{srv.icon}</td>
                <td className="p-4">
                  <button
                    onClick={() => handleTogglePublish(srv.id, srv.published)}
                    className="flex items-center gap-1.5"
                  >
                    {srv.published ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 text-[10px]">
                        <CheckCircle className="w-3 h-3" /> {t.admin?.services?.statusPublished || 'PUBLISHED'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-zinc-800/60 text-zinc-400 border border-zinc-700/60 text-[10px]">
                        <XCircle className="w-3 h-3" /> {t.admin?.services?.statusUnpublished || 'UNPUBLISHED'}
                      </span>
                    )}
                  </button>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/services/${srv.id}/edit`}
                      className="p-1.5 hover:bg-white/5 text-concrete hover:text-gold"
                      title={language === 'bg' ? 'Редактирай услуга' : 'Edit service'}
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(srv.id, srv.name)}
                      className="p-1.5 hover:bg-white/5 text-concrete hover:text-rose-400"
                      title={language === 'bg' ? 'Изтрий услуга' : 'Delete service'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
