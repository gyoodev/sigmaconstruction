'use client';

import React, { useEffect, useState } from 'react';
import {
  getEmailTemplates,
  updateEmailTemplate,
} from '@/lib/firebase/firestore';
import { INITIAL_EMAIL_TEMPLATES } from '@/lib/initial-data';
import { EmailTemplate } from '@/lib/types/activity';
import { Mail, Save, Code } from 'lucide-react';

export default function AdminEmailTemplatesPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>(INITIAL_EMAIL_TEMPLATES);
  const [activeTemplateId, setActiveTemplateId] = useState(templates[0]?.id);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getEmailTemplates();
      setTemplates(data);
      if (data.length > 0) setActiveTemplateId(data[0].id);
    }
    load();
  }, []);

  const activeTemplate = templates.find((t) => t.id === activeTemplateId) || templates[0];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTemplate) return;
    setIsSaving(true);
    try {
      await updateEmailTemplate(activeTemplate.id, activeTemplate);
      setToast('Email template saved successfully');
      setTimeout(() => setToast(null), 3000);
    } catch {
      alert('Failed to save template');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            EMAIL TEMPLATES CMS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Customize automated customer confirmation and internal executive notification dispatches.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 4 Cols: Template Tabs */}
        <div className="lg:col-span-4 space-y-2">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => setActiveTemplateId(tpl.id)}
              className={`w-full p-4 text-left border transition-all ${
                activeTemplateId === tpl.id
                  ? 'bg-charcoal border-gold text-gold font-bold shadow-md'
                  : 'bg-charcoal/40 border-white/10 text-concrete hover:text-offwhite'
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase">
                <Mail className="w-3.5 h-3.5" />
                <span>{tpl.name}</span>
              </div>
              <span className="font-mono text-[10px] text-concrete block mt-1">
                KEY: {tpl.key}
              </span>
            </button>
          ))}
        </div>

        {/* Right 8 Cols: Template Editor */}
        <div className="lg:col-span-8">
          {activeTemplate && (
            <form onSubmit={handleSave} className="p-6 bg-charcoal/80 border border-white/10 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-gold uppercase tracking-widest">
                  EDITING: {activeTemplate.name}
                </span>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase transition-colors flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSaving ? 'SAVING...' : 'SAVE TEMPLATE'}</span>
                </button>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  EMAIL SUBJECT LINE
                </label>
                <input
                  value={activeTemplate.subject}
                  onChange={(e) => {
                    const copy = [...templates];
                    const idx = copy.findIndex((t) => t.id === activeTemplate.id);
                    copy[idx].subject = e.target.value;
                    setTemplates(copy);
                  }}
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  HEADING
                </label>
                <input
                  value={activeTemplate.heading}
                  onChange={(e) => {
                    const copy = [...templates];
                    const idx = copy.findIndex((t) => t.id === activeTemplate.id);
                    copy[idx].heading = e.target.value;
                    setTemplates(copy);
                  }}
                  className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                  EMAIL BODY TEMPLATE
                </label>
                <textarea
                  rows={8}
                  value={activeTemplate.body}
                  onChange={(e) => {
                    const copy = [...templates];
                    const idx = copy.findIndex((t) => t.id === activeTemplate.id);
                    copy[idx].body = e.target.value;
                    setTemplates(copy);
                  }}
                  className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none leading-relaxed"
                />
              </div>

              <div className="p-4 bg-obsidian border border-white/5 space-y-2">
                <span className="font-mono text-[10px] text-gold uppercase tracking-wider flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5" />
                  AVAILABLE MERGE VARIABLES (CLICK TO INSERT):
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeTemplate.variables.map((v) => (
                    <span
                      key={v}
                      className="px-2 py-0.5 bg-charcoal border border-white/10 font-mono text-[10px] text-offwhite"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
