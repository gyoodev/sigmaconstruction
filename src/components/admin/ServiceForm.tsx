'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import Link from 'next/link';
import { serviceFormSchema, ServiceFormData } from '@/lib/schemas/service.schema';
import { Service } from '@/lib/types/service';
import { createService, updateService } from '@/lib/firebase/firestore';
import {
  Save,
  ArrowLeft,
  Building2,
  House,
  Building,
  Factory,
  Hammer,
  DraftingCompass,
  Layers,
  ShieldCheck,
  Compass,
  Route,
  Shovel,
  Tractor,
  Truck,
} from 'lucide-react';

const AVAILABLE_ICONS = [
  'Route',
  'Shovel',
  'Tractor',
  'Truck',
  'Layers',
  'Hammer',
  'DraftingCompass',
  'ShieldCheck',
  'Building2',
  'Factory',
];

const ICON_MAP: Record<string, React.ReactNode> = {
  Route: <Route className="w-4 h-4" />,
  Shovel: <Shovel className="w-4 h-4" />,
  Tractor: <Tractor className="w-4 h-4" />,
  Truck: <Truck className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Hammer: <Hammer className="w-4 h-4" />,
  DraftingCompass: <DraftingCompass className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Building2: <Building2 className="w-4 h-4" />,
  Factory: <Factory className="w-4 h-4" />,
};

interface ServiceFormProps {
  initialService?: Service;
  isEdit?: boolean;
}

export function ServiceForm({ initialService, isEdit = false }: ServiceFormProps) {
  const router = useRouter();
  const [featureInput, setFeatureInput] = useState('');
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: initialService
      ? {
          number: initialService.number,
          name: initialService.name,
          slug: initialService.slug,
          description: initialService.description,
          longDescription: initialService.longDescription || '',
          icon: initialService.icon,
          image: initialService.image,
          features: initialService.features || [],
          published: initialService.published,
          order: initialService.order,
          seoTitle: initialService.seoTitle || '',
          seoDescription: initialService.seoDescription || '',
        }
      : {
          number: '07',
          name: '',
          slug: '',
          description: '',
          longDescription: '',
          icon: 'Route',
          image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?q=80&w=2070&auto=format&fit=crop',
          features: ['Пътно строителство и асфалтиране', '3D GPS лазерно нивелиране Trimble', 'Контрол по БДС EN 13108'],
          published: true,
          order: 7,
        },
  });

  const selectedIcon = watch('icon');
  const features = watch('features') || [];
  const imageUrl = watch('image');

  const addFeature = () => {
    if (featureInput.trim() && !features.includes(featureInput.trim())) {
      setValue('features', [...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const removeFeature = (feat: string) => {
    setValue('features', features.filter((f) => f !== feat));
  };

  const onSubmit = async (data: ServiceFormData) => {
    setServerError(null);
    try {
      if (isEdit && initialService) {
        await updateService(initialService.id, data);
      } else {
        await createService(data);
      }
      router.push('/admin/services');
    } catch (err: any) {
      setServerError(err.message || 'Failed to save service');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-20">
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/services"
            className="p-2 bg-charcoal hover:bg-white/10 text-concrete hover:text-offwhite border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="font-sans text-xl font-black uppercase tracking-tight text-offwhite">
            {isEdit ? `EDIT: ${initialService?.name}` : 'ADD NEW SERVICE'}
          </h1>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSubmitting ? 'SAVING...' : 'SAVE SERVICE'}</span>
        </button>
      </div>

      {serverError && (
        <div className="p-4 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-mono">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              SERVICE DETAILS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  NUMBER (e.g. 01) *
                </label>
                <input
                  {...register('number')}
                  placeholder="01"
                  className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.number && <p className="text-xs text-rose-400 font-mono mt-1">{errors.number.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  SERVICE NAME *
                </label>
                <input
                  {...register('name')}
                  placeholder="e.g. GENERAL CONSTRUCTION"
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
                {errors.name && <p className="text-xs text-rose-400 font-mono mt-1">{errors.name.message}</p>}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                SLUG *
              </label>
              <input
                {...register('slug')}
                placeholder="general-construction"
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
              {errors.slug && <p className="text-xs text-rose-400 font-mono mt-1">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                SHORT DESCRIPTION *
              </label>
              <textarea
                {...register('description')}
                rows={3}
                placeholder="High-level discipline summary..."
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
              {errors.description && <p className="text-xs text-rose-400 font-mono mt-1">{errors.description.message}</p>}
            </div>

            {/* Icon Picker */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-2">
                SELECT SERVICE / MACHINERY ICON *
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {AVAILABLE_ICONS.map((iconName) => (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => setValue('icon', iconName)}
                    className={`p-3 border flex flex-col items-center gap-1.5 transition-all ${
                      selectedIcon === iconName
                        ? 'bg-gold text-obsidian border-gold font-bold'
                        : 'bg-obsidian text-concrete hover:text-offwhite border-white/10'
                    }`}
                  >
                    <div className={selectedIcon === iconName ? 'text-obsidian' : 'text-gold'}>
                      {ICON_MAP[iconName]}
                    </div>
                    <span className="font-mono text-[10px] truncate w-full text-center">{iconName}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete">
                SERVICE DELIVERABLES / FEATURES
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  placeholder="e.g. 3D GPS лазерно нивелиране с точност ±2.0 мм"
                  className="flex-1 bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="px-4 py-2.5 bg-charcoal hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 font-mono text-xs uppercase"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1.5">
                {features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center justify-between p-2 bg-obsidian border border-white/5 font-mono text-xs text-offwhite"
                  >
                    <span>{feat}</span>
                    <button
                      type="button"
                      onClick={() => removeFeature(feat)}
                      className="text-concrete hover:text-rose-400"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Image & Status */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              IMAGE & VISIBILITY
            </h3>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                BACKGROUND IMAGE URL *
              </label>
              <input
                {...register('image')}
                placeholder="https://..."
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
              {errors.image && <p className="text-xs text-rose-400 font-mono mt-1">{errors.image.message}</p>}
            </div>

            {imageUrl && (
              <div className="relative aspect-[4/3] w-full bg-obsidian border border-white/10 overflow-hidden">
                <Image src={imageUrl} alt="" fill className="object-cover" />
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="published"
                {...register('published')}
                className="accent-gold w-4 h-4 cursor-pointer"
              />
              <label htmlFor="published" className="font-mono text-xs text-offwhite cursor-pointer">
                PUBLISHED PUBLICLY
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
