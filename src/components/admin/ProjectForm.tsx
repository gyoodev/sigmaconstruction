'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import {
  projectFormSchema,
  ProjectFormData,
} from '@/lib/schemas/project.schema';
import { Project, ProjectCategory, ProjectStatus } from '@/lib/types/project';
import { createProject, updateProject } from '@/lib/firebase/firestore';
import {
  Save,
  CheckCircle,
  Eye,
  Plus,
  Trash2,
  Image as ImageIcon,
  ArrowLeft,
  Layers,
  Cpu,
  Globe,
} from 'lucide-react';
import Link from 'next/link';

interface ProjectFormProps {
  initialProject?: Project;
  isEdit?: boolean;
}

export function ProjectForm({ initialProject, isEdit = false }: ProjectFormProps) {
  const router = useRouter();
  const [techInput, setTechInput] = useState('');
  const [materialInput, setMaterialInput] = useState('');
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [galleryCaptionInput, setGalleryCaptionInput] = useState('');
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: initialProject
      ? {
          name: initialProject.name,
          slug: initialProject.slug,
          projectNumber: initialProject.projectNumber,
          category: initialProject.category,
          location: initialProject.location,
          year: initialProject.year,
          status: initialProject.status,
          client: initialProject.client || '',
          area: initialProject.area,
          duration: initialProject.duration,
          teamSize: initialProject.teamSize,
          description: initialProject.description,
          shortDescription: initialProject.shortDescription,
          mainImage: initialProject.mainImage,
          gallery: initialProject.gallery || [],
          architect: initialProject.architect || '',
          engineer: initialProject.engineer || '',
          constructionManager: initialProject.constructionManager || '',
          technologies: initialProject.technologies || [],
          materials: initialProject.materials || [],
          featured: initialProject.featured || false,
          order: initialProject.order || 0,
          seoTitle: initialProject.seoTitle || '',
          seoDescription: initialProject.seoDescription || '',
          seoImage: initialProject.seoImage || '',
        }
      : {
          name: '',
          slug: '',
          projectNumber: 'SIGMA / 00',
          category: 'Road',
          location: 'Sofia, Bulgaria',
          year: '2026',
          status: 'DRAFT',
          client: '',
          area: '5,000 m²',
          duration: '18 MONTHS',
          teamSize: '30 SPECIALISTS',
          description: '',
          shortDescription: '',
          mainImage: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=2070&auto=format&fit=crop',
          gallery: [],
          technologies: ['3D GPS Автоматизиран Контрол (Trimble)', 'Непрекъснат Контрол на Уплътняването', 'Полимер-Модифициран Битум'],
          materials: ['Сплитмастик SMA 11', 'Плътен Асфалтобетон AC 22', 'Фракциониран Трошен Камък 0-63 мм'],
          featured: false,
          order: 1,
        },
  });

  const technologies = watch('technologies') || [];
  const materials = watch('materials') || [];
  const gallery = watch('gallery') || [];
  const currentStatus = watch('status');
  const mainImageUrl = watch('mainImage');

  // Auto generate slug from name if empty
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue('name', val);
    if (!isEdit && val) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setValue('slug', generatedSlug, { shouldValidate: true });
    }
  };

  const addTechnology = () => {
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      setValue('technologies', [...technologies, techInput.trim()]);
      setTechInput('');
    }
  };

  const removeTechnology = (item: string) => {
    setValue('technologies', technologies.filter((t) => t !== item));
  };

  const addMaterial = () => {
    if (materialInput.trim() && !materials.includes(materialInput.trim())) {
      setValue('materials', [...materials, materialInput.trim()]);
      setMaterialInput('');
    }
  };

  const removeMaterial = (item: string) => {
    setValue('materials', materials.filter((m) => m !== item));
  };

  const addGalleryItem = () => {
    if (galleryUrlInput.trim()) {
      const newItem = {
        id: `gal-${Date.now()}`,
        url: galleryUrlInput.trim(),
        caption: galleryCaptionInput.trim() || undefined,
        isCover: gallery.length === 0,
      };
      setValue('gallery', [...gallery, newItem]);
      setGalleryUrlInput('');
      setGalleryCaptionInput('');
    }
  };

  const removeGalleryItem = (id: string) => {
    setValue('gallery', gallery.filter((g) => g.id !== id));
  };

  const onSubmit = async (data: ProjectFormData) => {
    setServerError(null);
    try {
      if (isEdit && initialProject) {
        await updateProject(initialProject.id, data);
      } else {
        await createProject(data);
      }
      router.push('/admin/projects');
    } catch (err: any) {
      setServerError(err.message || 'Failed to save project');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-20">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 sticky top-16 bg-obsidian/95 backdrop-blur-md z-20 pt-2">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects"
            className="p-2 bg-charcoal hover:bg-white/10 text-concrete hover:text-offwhite border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-sans text-xl font-black uppercase tracking-tight text-offwhite">
              {isEdit ? `EDIT: ${initialProject?.name}` : 'CREATE NEW PROJECT'}
            </h1>
            <span className="font-mono text-xs text-gold">
              STATUS: {currentStatus}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setValue('status', 'DRAFT');
              handleSubmit(onSubmit)();
            }}
            disabled={isSubmitting}
            className="px-4 py-2.5 bg-charcoal hover:bg-white/10 text-offwhite border border-white/10 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setValue('status', 'PUBLISHED');
              handleSubmit(onSubmit)();
            }}
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>{isSubmitting ? 'SAVING...' : 'PUBLISH PROJECT'}</span>
          </button>
        </div>
      </div>

      {serverError && (
        <div className="p-4 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-mono">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Main Form */}
        <div className="lg:col-span-8 space-y-8">
          {/* 1. Core Identification */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              01 / CORE IDENTIFICATION & TYPOLOGY
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  PROJECT NAME *
                </label>
                <input
                  {...register('name')}
                  onChange={handleNameChange}
                  placeholder="e.g. VILLA ALPHA"
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.name && <p className="text-xs text-rose-400 font-mono mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  SLUG (URL IDENTIFIER) *
                </label>
                <input
                  {...register('slug')}
                  placeholder="villa-alpha"
                  className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.slug && <p className="text-xs text-rose-400 font-mono mt-1">{errors.slug.message}</p>}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  PROJECT NUMBER *
                </label>
                <input
                  {...register('projectNumber')}
                  placeholder="SIGMA / 001"
                  className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.projectNumber && <p className="text-xs text-rose-400 font-mono mt-1">{errors.projectNumber.message}</p>}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  CATEGORY *
                </label>
                <select
                  {...register('category')}
                  className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                >
                  <option value="Road">Road Construction (Пътно Строителство)</option>
                  <option value="Excavation">Excavation & Earthmoving (Изкопни Дейности)</option>
                  <option value="Asphalt">Asphalting & Pavement (Асфалтиране & Настилки)</option>
                  <option value="Infrastructure">Infrastructure (Инфраструктура)</option>
                  <option value="Industrial">Industrial Sites (Индустриални Терени)</option>
                  <option value="Commercial">Commercial Logistics (Търговски Площи)</option>
                  <option value="Renovation">Rehabilitation (Рехабилитация)</option>
                  <option value="Residential">Residential Infrastructure (Жилищна Инфраструктура)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  LOCATION *
                </label>
                <input
                  {...register('location')}
                  placeholder="Varna, Bulgaria"
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.location && <p className="text-xs text-rose-400 font-mono mt-1">{errors.location.message}</p>}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  COMPLETION YEAR *
                </label>
                <input
                  {...register('year')}
                  placeholder="2026"
                  className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.year && <p className="text-xs text-rose-400 font-mono mt-1">{errors.year.message}</p>}
              </div>
            </div>
          </div>

          {/* 2. Key Metrics & Scope */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              02 / TECHNICAL METRICS & SCOPE
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  TOTAL BUILT AREA *
                </label>
                <input
                  {...register('area')}
                  placeholder="4,820 m²"
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.area && <p className="text-xs text-rose-400 font-mono mt-1">{errors.area.message}</p>}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  DURATION *
                </label>
                <input
                  {...register('duration')}
                  placeholder="18 MONTHS"
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.duration && <p className="text-xs text-rose-400 font-mono mt-1">{errors.duration.message}</p>}
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  SPECIALIST TEAM *
                </label>
                <input
                  {...register('teamSize')}
                  placeholder="32 SPECIALISTS"
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.teamSize && <p className="text-xs text-rose-400 font-mono mt-1">{errors.teamSize.message}</p>}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                SHORT SUMMARY *
              </label>
              <textarea
                {...register('shortDescription')}
                rows={2}
                placeholder="High-level architectural narrative..."
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
              {errors.shortDescription && <p className="text-xs text-rose-400 font-mono mt-1">{errors.shortDescription.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                FULL ARCHITECTURAL & ENGINEERING NARRATIVE *
              </label>
              <textarea
                {...register('description')}
                rows={5}
                placeholder="Comprehensive structural scope, geotechnical challenges, and execution details..."
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none leading-relaxed"
              />
              {errors.description && <p className="text-xs text-rose-400 font-mono mt-1">{errors.description.message}</p>}
            </div>
          </div>

          {/* 3. Applied Technologies & Materials */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-6">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              03 / TECHNOLOGIES & MATERIALS SPECIFICATIONS
            </h3>

            {/* Technologies */}
            <div className="space-y-3">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete">
                APPLIED ENGINEERING TECHNOLOGIES
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTechnology();
                    }
                  }}
                  placeholder="e.g. 4D BIM Clash Detection"
                  className="flex-1 bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addTechnology}
                  className="px-4 py-2.5 bg-charcoal hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 font-mono text-xs uppercase"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {technologies.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-obsidian border border-white/10 text-offwhite font-mono text-xs"
                  >
                    <span>{t}</span>
                    <button
                      type="button"
                      onClick={() => removeTechnology(t)}
                      className="text-concrete hover:text-rose-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete">
                MATERIALS PALETTE
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={materialInput}
                  onChange={(e) => setMaterialInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addMaterial();
                    }
                  }}
                  placeholder="e.g. Сплитмастик SMA 11 / Фракция 0-63 мм"
                  className="flex-1 bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addMaterial}
                  className="px-4 py-2.5 bg-charcoal hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 font-mono text-xs uppercase"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {materials.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-obsidian border border-white/10 text-offwhite font-mono text-xs"
                  >
                    <span>{m}</span>
                    <button
                      type="button"
                      onClick={() => removeMaterial(m)}
                      className="text-concrete hover:text-rose-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4. High-Res Photo Gallery */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              04 / HIGH-RES PHOTO GALLERY ({gallery.length})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="url"
                value={galleryUrlInput}
                onChange={(e) => setGalleryUrlInput(e.target.value)}
                placeholder="Image URL (https://...)"
                className="bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={galleryCaptionInput}
                  onChange={(e) => setGalleryCaptionInput(e.target.value)}
                  placeholder="Caption (e.g. Асфалтополагане на износващ пласт)"
                  className="flex-1 bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addGalleryItem}
                  className="px-4 py-2.5 bg-gold text-obsidian font-mono text-xs font-bold uppercase"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
              {gallery.map((item) => (
                <div key={item.id} className="relative aspect-[16/10] bg-obsidian border border-white/10 group">
                  <Image src={item.url} alt="" fill className="object-cover" />
                  <div className="absolute inset-0 bg-obsidian/70 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-between">
                    <span className="font-mono text-[10px] text-offwhite truncate">{item.caption || 'No caption'}</span>
                    <button
                      type="button"
                      onClick={() => removeGalleryItem(item.id)}
                      className="p-1 bg-rose-900 text-white self-end hover:bg-rose-700 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Media & Settings */}
        <div className="lg:col-span-4 space-y-6">
          {/* Main Cover Image Preview */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              COVER HERO IMAGE *
            </h3>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                IMAGE URL
              </label>
              <input
                {...register('mainImage')}
                placeholder="https://..."
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
              {errors.mainImage && <p className="text-xs text-rose-400 font-mono mt-1">{errors.mainImage.message}</p>}
            </div>

            {mainImageUrl && (
              <div className="relative aspect-[16/10] w-full bg-obsidian border border-white/10 overflow-hidden">
                <Image src={mainImageUrl} alt="" fill className="object-cover" />
              </div>
            )}
          </div>

          {/* Project Stakeholders */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              STAKEHOLDERS & CREDITS
            </h3>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                ROAD DESIGNER / ПРОЕКТАНТ НА ПЪТНАТА ЧАСТ
              </label>
              <input
                {...register('architect')}
                placeholder="ИнфраПроект Консулт ООД"
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                LEAD HIGHWAY ENGINEER / ГЛАВЕН ИНЖЕНЕР
              </label>
              <input
                {...register('engineer')}
                placeholder="инж. Димитър Василев"
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                SITE SUPERVISOR / ТЕХНИЧЕСКИ РЪКОВОДИТЕЛ
              </label>
              <input
                {...register('constructionManager')}
                placeholder="K. Dimitrov"
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                CLIENT / SPONSOR
              </label>
              <input
                {...register('client')}
                placeholder="Private Client"
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* SEO & Visibility */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              SEO & SEARCH VISIBILITY
            </h3>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="featured"
                {...register('featured')}
                className="accent-gold w-4 h-4 cursor-pointer"
              />
              <label htmlFor="featured" className="font-mono text-xs text-offwhite cursor-pointer">
                FEATURE ON HOMEPAGE
              </label>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                CUSTOM SEO TITLE
              </label>
              <input
                {...register('seoTitle')}
                placeholder="Villa Alpha | Sigma Construction"
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                META DESCRIPTION
              </label>
              <textarea
                {...register('seoDescription')}
                rows={2}
                placeholder="Search engine snippet..."
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
