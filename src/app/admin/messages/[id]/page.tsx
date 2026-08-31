'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Mail,
  Phone,
  Building2,
  Calendar,
  DollarSign,
  Save,
  CheckCircle,
  Archive,
  Trash2,
  Send,
  User,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import {
  getMessageById,
  updateMessageStatus,
  deleteMessage,
} from '@/lib/firebase/firestore';
import { ContactMessage, MessageStatus } from '@/lib/types/message';
import { formatDateTime } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface MessageDetailPageProps {
  params: {
    id: string;
  };
}

export default function MessageDetailPage({ params }: MessageDetailPageProps) {
  const router = useRouter();
  const [message, setMessage] = useState<ContactMessage | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [status, setStatus] = useState<MessageStatus>('READ');
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const msg = await getMessageById(params.id);
      if (msg) {
        setMessage(msg);
        setAdminNotes(msg.adminNotes || '');
        setStatus(msg.status === 'NEW' ? 'READ' : msg.status);

        // Auto mark as READ if previously NEW
        if (msg.status === 'NEW') {
          await updateMessageStatus(msg.id, 'READ');
        }
      }
      setLoading(false);
    }
    load();
  }, [params.id]);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveNotes = async () => {
    if (!message) return;
    setIsSaving(true);
    try {
      const updated = await updateMessageStatus(message.id, status, adminNotes);
      setMessage(updated);
      showToast('Inquiry status and notes saved successfully');
    } catch {
      alert('Failed to update inquiry notes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!message) return;
    if (confirm(`Permanently delete inquiry from ${message.name}?`)) {
      await deleteMessage(message.id);
      router.push('/admin/messages');
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center font-mono text-xs text-gold uppercase">
        LOADING INQUIRY RECORD...
      </div>
    );
  }

  if (!message) {
    return (
      <div className="py-20 text-center font-mono text-xs text-concrete">
        INQUIRY NOT FOUND
      </div>
    );
  }

  const replyMailto = `mailto:${message.email}?subject=${encodeURIComponent(
    `Sigma Construction: Regarding your ${message.projectType} project inquiry`
  )}&body=${encodeURIComponent(
    `Dear ${message.name},\n\nThank you for reaching out to Sigma Construction.\n\nRegarding your inquiry:\n"${message.message}"\n\n`
  )}`;

  return (
    <div className="space-y-6 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/messages"
            className="p-2 bg-charcoal hover:bg-white/10 text-concrete hover:text-offwhite border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-sans text-xl font-black uppercase tracking-tight text-offwhite">
              INQUIRY: {message.name}
            </h1>
            <span className="font-mono text-xs text-concrete">
              RECEIVED {formatDateTime(message.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={replyMailto}
            className="px-4 py-2 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>REPLY VIA EMAIL</span>
          </a>
          <button
            onClick={handleDelete}
            className="p-2 bg-charcoal hover:bg-rose-950 text-concrete hover:text-rose-400 border border-white/10"
            title="Delete inquiry"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Full Message Body */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-gold uppercase tracking-widest">
                TRANSMITTED PROJECT BRIEF
              </span>
              <StatusBadge status={status} />
            </div>

            <div className="p-6 bg-obsidian border border-white/5 font-sans text-sm text-offwhite leading-relaxed whitespace-pre-line">
              {message.message}
            </div>
          </div>

          {/* Internal Admin Notes */}
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-gold uppercase tracking-widest">
                INTERNAL STRUCTURAL / ESTIMATING NOTES
              </span>
              <span className="font-mono text-[10px] text-concrete">PRIVATE AUDIT LOG</span>
            </div>

            <textarea
              rows={4}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add internal notes on site surveys, assigned project engineers, budget viability..."
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-xs text-offwhite placeholder:text-concrete/40 focus:border-gold focus:outline-none"
            />

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <label className="font-mono text-xs text-concrete">STATUS:</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as MessageStatus)}
                  className="bg-obsidian border border-white/10 p-2 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
                >
                  <option value="NEW">NEW</option>
                  <option value="READ">READ</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="REPLIED">REPLIED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>

              <button
                onClick={handleSaveNotes}
                disabled={isSaving}
                className="px-5 py-2 bg-charcoal hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? 'SAVING...' : 'SAVE NOTES & STATUS'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Stakeholder Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
              STAKEHOLDER PROFILE
            </h3>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <span className="text-concrete block text-[10px]">NAME:</span>
                <span className="text-offwhite font-bold text-sm font-sans">{message.name}</span>
              </div>

              <div>
                <span className="text-concrete block text-[10px]">COMPANY:</span>
                <span className="text-offwhite">{message.company || 'Not Specified'}</span>
              </div>

              <div>
                <span className="text-concrete block text-[10px]">EMAIL ADDRESS:</span>
                <a href={`mailto:${message.email}`} className="text-gold hover:underline">
                  {message.email}
                </a>
              </div>

              {message.phone && (
                <div>
                  <span className="text-concrete block text-[10px]">PHONE NUMBER:</span>
                  <a href={`tel:${message.phone}`} className="text-offwhite hover:underline">
                    {message.phone}
                  </a>
                </div>
              )}

              <div>
                <span className="text-concrete block text-[10px]">PROJECT TYPOLOGY:</span>
                <span className="text-offwhite font-bold">{message.projectType}</span>
              </div>

              <div>
                <span className="text-concrete block text-[10px]">ESTIMATED BUDGET:</span>
                <span className="text-gold font-bold">{message.estimatedBudget || 'Unspecified'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
