'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Filter,
  MessageSquare,
  Mail,
  Phone,
  Trash2,
  CheckCircle,
  Archive,
  Clock,
  Eye,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import {
  getContactMessages,
  updateMessageStatus,
  deleteMessage,
} from '@/lib/firebase/firestore';
import { ContactMessage, MessageStatus } from '@/lib/types/message';
import { formatDateTime } from '@/lib/utils';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await getContactMessages();
      setMessages(data);
    } catch (err) {
      console.warn('Fetch messages error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleStatusChange = async (id: string, status: MessageStatus) => {
    try {
      await updateMessageStatus(id, status);
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
      showToast(`Inquiry status updated to ${status}`);
    } catch {
      alert('Failed to update inquiry status');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Delete inquiry from "${name}"?`)) {
      try {
        await deleteMessage(id);
        setMessages((prev) => prev.filter((m) => m.id !== id));
        showToast('Inquiry deleted');
      } catch {
        alert('Failed to delete message');
      }
    }
  };

  const filteredMessages = messages.filter((m) => {
    const mName = m.name || '';
    const mEmail = m.email || '';
    const mCompany = m.company || '';
    const mMessage = m.message || '';
    const matchesSearch =
      mName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mMessage.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
            CLIENT INQUIRIES & RFP INBOX
          </h1>
          <p className="font-mono text-xs text-concrete">
            Manage incoming capital proposals, client communications, and dispatch logs.
          </p>
        </div>

        <div className="font-mono text-xs text-gold">
          {messages.filter((m) => m.status === 'NEW').length} UNREAD INQUIRIES
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 bg-charcoal/80 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative sm:col-span-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search sender, company, email or scope..."
            className="w-full bg-obsidian border border-white/10 p-2.5 pl-9 font-sans text-xs text-offwhite placeholder:text-concrete/40 focus:border-gold focus:outline-none"
          />
          <Search className="w-4 h-4 text-concrete absolute left-3 top-3" />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
          >
            <option value="ALL">ALL STATUSES</option>
            <option value="NEW">NEW / UNREAD</option>
            <option value="READ">READ</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="REPLIED">REPLIED</option>
            <option value="ARCHIVED">ARCHIVED</option>
          </select>
        </div>
      </div>

      {/* Messages List Table */}
      <div className="bg-charcoal/80 border border-white/10 overflow-hidden shadow-xl">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-obsidian/60 border-b border-white/10 text-concrete text-[10px] uppercase tracking-wider">
            <tr>
              <th className="p-4">Sender & Company</th>
              <th className="p-4">Typology / Budget</th>
              <th className="p-4">Message Snippet</th>
              <th className="p-4">Status</th>
              <th className="p-4">Received</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredMessages.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-12 text-center text-concrete space-y-2">
                  <MessageSquare className="w-8 h-8 mx-auto text-concrete/40" />
                  <div>NO INQUIRIES MATCHING CRITERIA</div>
                </td>
              </tr>
            ) : (
              filteredMessages.map((msg) => {
                const isNew = msg.status === 'NEW';
                return (
                  <tr
                    key={msg.id}
                    className={`hover:bg-obsidian/40 transition-colors ${
                      isNew ? 'bg-gold/5 font-semibold' : ''
                    }`}
                  >
                    <td className="p-4">
                      <div className="font-sans font-bold text-sm text-offwhite flex items-center gap-2">
                        {isNew && <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />}
                        <span>{msg.name}</span>
                      </div>
                      <div className="font-mono text-[10px] text-concrete font-normal">
                        {msg.company || 'Private Client'} • {msg.email}
                      </div>
                    </td>

                    <td className="p-4 text-concrete">
                      <div className="text-offwhite font-medium">{msg.projectType}</div>
                      <div className="text-[10px] text-gold">{msg.estimatedBudget || 'Unspecified'}</div>
                    </td>

                    <td className="p-4 text-concrete">
                      <div className="line-clamp-2 max-w-xs font-sans text-xs">
                        {msg.message}
                      </div>
                    </td>

                    <td className="p-4">
                      <StatusBadge status={msg.status} />
                    </td>

                    <td className="p-4 text-concrete text-[11px]">
                      {formatDateTime(msg.createdAt)}
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/messages/${msg.id}`}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-gold"
                          title="View complete inquiry"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleStatusChange(msg.id, 'ARCHIVED')}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-amber-400"
                          title="Archive message"
                        >
                          <Archive className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDelete(msg.id, msg.name)}
                          className="p-1.5 hover:bg-white/5 text-concrete hover:text-rose-400"
                          title="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
