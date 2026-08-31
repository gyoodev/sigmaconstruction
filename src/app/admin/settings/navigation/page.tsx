'use client';

import React, { useEffect, useState } from 'react';
import {
  getNavigationItems,
  saveNavigationItems,
} from '@/lib/firebase/firestore';
import { INITIAL_NAVIGATION } from '@/lib/initial-data';
import { NavigationItem } from '@/lib/types/settings';
import { Save, Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff } from 'lucide-react';

export default function AdminNavigationSettingsPage() {
  const [items, setItems] = useState<NavigationItem[]>(INITIAL_NAVIGATION);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getNavigationItems();
      setItems(data);
      setLoading(false);
    }
    load();
  }, []);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await saveNavigationItems(items);
      showToast('Navigation menu updated successfully');
    } catch {
      alert('Failed to save navigation');
    } finally {
      setIsSaving(false);
    }
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        id: `nav-${Date.now()}`,
        label: 'New Link',
        url: '/',
        openInNewTab: false,
        visible: true,
        order: items.length + 1,
      },
    ]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;

    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    newItems.forEach((item, i) => (item.order = i + 1));
    setItems(newItems);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            NAVIGATION MENU MANAGEMENT
          </h1>
          <p className="font-mono text-xs text-concrete">
            Customize header navigation links, reorder priorities, and control visibility.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE NAVIGATION'}</span>
        </button>
      </div>

      <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-mono text-xs text-gold uppercase tracking-widest">
            ACTIVE HEADER LINKS ({items.length})
          </span>
          <button
            type="button"
            onClick={addItem}
            className="px-3 py-1.5 bg-obsidian border border-white/10 hover:border-gold text-gold font-mono text-xs uppercase flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Menu Link</span>
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 bg-obsidian border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                <div>
                  <label className="block font-mono text-[10px] text-concrete uppercase mb-1">LABEL</label>
                  <input
                    value={item.label}
                    onChange={(e) => {
                      const copy = [...items];
                      copy[idx].label = e.target.value;
                      setItems(copy);
                    }}
                    className="w-full bg-charcoal border border-white/10 p-2 font-sans text-xs font-bold text-offwhite focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-concrete uppercase mb-1">URL PATH</label>
                  <input
                    value={item.url}
                    onChange={(e) => {
                      const copy = [...items];
                      copy[idx].url = e.target.value;
                      setItems(copy);
                    }}
                    className="w-full bg-charcoal border border-white/10 p-2 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => moveItem(idx, 'up')}
                  disabled={idx === 0}
                  className="p-2 bg-charcoal border border-white/10 hover:bg-white/10 text-concrete hover:text-offwhite disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 'down')}
                  disabled={idx === items.length - 1}
                  className="p-2 bg-charcoal border border-white/10 hover:bg-white/10 text-concrete hover:text-offwhite disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const copy = [...items];
                    copy[idx].visible = !copy[idx].visible;
                    setItems(copy);
                  }}
                  className={`p-2 border transition-colors ${
                    item.visible ? 'bg-emerald-950/60 border-emerald-800 text-emerald-400' : 'bg-charcoal border-white/10 text-concrete'
                  }`}
                  title="Toggle Visibility"
                >
                  {item.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="p-2 bg-charcoal border border-white/10 hover:bg-rose-950 text-concrete hover:text-rose-400"
                  title="Remove"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
