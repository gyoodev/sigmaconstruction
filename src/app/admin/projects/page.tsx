'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Copy,
  CheckCircle,
  Archive,
  ArrowUpDown,
  Building2,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import {
  getProjects,
  updateProject,
  deleteProject,
  createProject,
} from '@/lib/firebase/firestore';
import { Project, ProjectCategory, ProjectStatus } from '@/lib/types/project';
import { formatDate } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminProjectsPage() {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      console.warn('Projects fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleStatusChange = async (id: string, newStatus: ProjectStatus) => {
    try {
      await updateProject(id, { status: newStatus });
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
      );
      showToast(t.admin?.projects?.statusUpdated || `Project status updated to ${newStatus}`);
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    const confirmMsg = language === 'bg' 
      ? `Сигурни ли сте, че искате да изтриете "${name}"?`
      : `Are you sure you want to permanently delete "${name}"?`;
    if (confirm(confirmMsg)) {
      try {
        await deleteProject(id);
        setProjects((prev) => prev.filter((p) => p.id !== id));
        showToast(t.admin?.projects?.deletedSuccess || 'Project deleted successfully');
      } catch (err) {
        alert('Failed to delete project');
      }
    }
  };

  const handleDuplicate = async (project: Project) => {
    try {
      const copy = {
        ...project,
        name: `${project.name} (${language === 'bg' ? 'Копие' : 'Copy'})`,
        slug: `${project.slug}-copy-${Date.now().toString().slice(-4)}`,
        status: 'DRAFT' as ProjectStatus,
      };
      const created = await createProject(copy);
      setProjects((prev) => [created, ...prev]);
      showToast(t.admin?.projects?.duplicatedSuccess || 'Project duplicated as draft');
    } catch (err) {
      alert('Failed to duplicate project');
    }
  };

  const filteredProjects = projects.filter((p) => {
    const pName = p.name || '';
    const pLocation = p.location || '';
    const pNumber = p.projectNumber || '';
    const matchesSearch =
      pName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || p.category === categoryFilter;
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            {t.admin?.projects?.title || 'PROJECT MANAGEMENT'}
          </h1>
          <p className="font-mono text-xs text-concrete">
            {t.admin?.projects?.subtitle || 'Create, publish, and manage architectural portfolio assets.'}
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="px-5 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{t.admin?.projects?.createBtn || 'CREATE NEW PROJECT'}</span>
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-4 bg-charcoal/80 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.admin?.projects?.searchPlaceholder || 'Search by name, location, or number...'}
            className="w-full bg-obsidian border border-white/10 p-2.5 pl-9 font-sans text-xs text-offwhite placeholder:text-concrete/40 focus:border-gold focus:outline-none"
          />
          <Search className="w-4 h-4 text-concrete absolute left-3 top-3" />
        </div>

        <div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
          >
            <option value="ALL">{t.admin?.projects?.categoryFilterAll || 'ALL CATEGORIES'}</option>
            <option value="Road">{language === 'bg' ? 'Пътно Строителство' : 'Road Construction'}</option>
            <option value="Excavation">{language === 'bg' ? 'Изкопни Дейности' : 'Excavation & Earthmoving'}</option>
            <option value="Asphalt">{language === 'bg' ? 'Асфалтиране & Настилки' : 'Asphalt & Paving'}</option>
            <option value="Infrastructure">{language === 'bg' ? 'Инфраструктура' : 'Infrastructure'}</option>
            <option value="Industrial">{language === 'bg' ? 'Индустриални Терени' : 'Industrial Sites'}</option>
            <option value="Commercial">{language === 'bg' ? 'Търговски Площи' : 'Commercial'}</option>
            <option value="Renovation">{language === 'bg' ? 'Рехабилитация' : 'Rehabilitation'}</option>
            <option value="Residential">{language === 'bg' ? 'Жилищни Терени' : 'Residential'}</option>
          </select>
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
          >
            <option value="ALL">{t.admin?.projects?.statusFilterAll || 'ALL STATUSES'}</option>
            <option value="PUBLISHED">{t.admin?.projects?.statusPublished || 'PUBLISHED'}</option>
            <option value="DRAFT">{t.admin?.projects?.statusDraft || 'DRAFT'}</option>
            <option value="ARCHIVED">{t.admin?.projects?.statusArchived || 'ARCHIVED'}</option>
          </select>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-charcoal/80 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[800px] text-left font-mono text-xs">
            <thead className="bg-obsidian/80 border-b border-white/10 text-concrete text-[10px] uppercase tracking-wider">
              <tr>
                <th className="p-4">{language === 'bg' ? 'Обект' : 'Project'}</th>
                <th className="p-4">{language === 'bg' ? 'Категория' : 'Category'}</th>
                <th className="p-4">{language === 'bg' ? 'РЗП / Срок' : 'Area / Dur.'}</th>
                <th className="p-4">{language === 'bg' ? 'Статус' : 'Status'}</th>
                <th className="p-4">{language === 'bg' ? 'Обновен' : 'Updated'}</th>
                <th className="p-4 text-right">{t.admin?.projects?.actions || 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-concrete space-y-3">
                    <Building2 className="w-8 h-8 mx-auto text-concrete/40" />
                    <div>{t.admin?.projects?.noProjectsFound || 'NO PROJECTS FOUND'}</div>
                    <Link
                      href="/admin/projects/new"
                      className="text-gold underline text-xs inline-block"
                    >
                      {language === 'bg' ? 'Създайте вашия първи обект →' : 'Create your first project →'}
                    </Link>
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-obsidian/40 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-10 bg-obsidian border border-white/10 overflow-hidden flex-shrink-0">
                          <Image src={p.mainImage} alt="" fill className="object-cover" />
                        </div>
                        <div>
                          <span className="font-sans font-bold text-sm text-offwhite block">
                            {p.name}
                          </span>
                          <span className="font-mono text-[10px] text-gold">
                            {p.projectNumber} • {p.location}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-concrete">{p.category}</td>

                    <td className="p-4 text-concrete">
                      <div>{p.area}</div>
                      <div className="text-[10px] text-concrete/60">{p.duration}</div>
                    </td>

                    <td className="p-4">
                      <StatusBadge status={p.status} />
                    </td>

                    <td className="p-4 text-concrete text-[11px]">
                      {formatDate(p.updatedAt || p.createdAt)}
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {p.status === 'PUBLISHED' ? (
                          <button
                            onClick={() => handleStatusChange(p.id, 'DRAFT')}
                            title={language === 'bg' ? 'Свали в чернова' : 'Unpublish to draft'}
                            className="p-1.5 hover:bg-white/5 text-concrete hover:text-amber-400"
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(p.id, 'PUBLISHED')}
                            title={language === 'bg' ? 'Публикувай веднага' : 'Publish immediately'}
                            className="p-1.5 hover:bg-white/5 text-concrete hover:text-emerald-400"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          onClick={() => handleDuplicate(p)}
                          title={t.admin?.projects?.duplicate || 'Duplicate project'}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-offwhite"
                        >
                          <Copy className="w-4 h-4" />
                        </button>

                        <Link
                          href={`/projects/${p.slug}`}
                          target="_blank"
                          title={t.admin?.projects?.viewPublic || 'Live preview'}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-gold"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>

                        <Link
                          href={`/admin/projects/${p.id}/edit`}
                          title={t.admin?.projects?.edit || 'Edit project details'}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-gold"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          title={t.admin?.projects?.delete || 'Delete project'}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
