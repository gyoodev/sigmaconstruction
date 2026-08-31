'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Upload,
  Search,
  Folder,
  Trash2,
  Copy,
  Check,
  Image as ImageIcon,
  ExternalLink,
} from 'lucide-react';
import {
  getMediaItems,
  addMediaItem,
  deleteMediaItem,
} from '@/lib/firebase/firestore';
import { uploadProjectImage } from '@/lib/firebase/storage';
import { MediaItem } from '@/lib/types/activity';
import { formatBytes, formatDate } from '@/lib/utils';

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [selectedFolder, setSelectedFolder] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const fetchMedia = async () => {
    const data = await getMediaItems();
    setMedia(data);
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const folder = selectedFolder === 'ALL' ? 'Projects' : selectedFolder;
        const uploadResult = await uploadProjectImage(file, folder.toLowerCase());

        await addMediaItem({
          filename: file.name,
          storagePath: uploadResult.storagePath,
          downloadUrl: uploadResult.downloadUrl,
          mimeType: file.type || 'image/jpeg',
          size: file.size,
          folder,
          uploadedBy: 'admin@sigmaconstruction.com',
        });
      }

      await fetchMedia();
      setToast('Media file(s) uploaded successfully');
      setTimeout(() => setToast(null), 3000);
    } catch (err: any) {
      alert('Upload failed: ' + (err.message || 'Unknown error'));
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.downloadUrl);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Delete media item "${name}"?`)) {
      await deleteMediaItem(id);
      setMedia((prev) => prev.filter((m) => m.id !== id));
      setToast('Media item deleted');
      setTimeout(() => setToast(null), 3000);
    }
  };

  const filteredMedia = media.filter((item) => {
    const matchesSearch = item.filename.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFolder = selectedFolder === 'ALL' || item.folder === selectedFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="space-y-6 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            MEDIA STORAGE LIBRARY
          </h1>
          <p className="font-mono text-xs text-concrete">
            Upload and manage architectural photography assets hosted on Firebase Storage.
          </p>
        </div>

        <label className="px-5 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2 cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>{isUploading ? 'UPLOADING...' : 'UPLOAD NEW ASSETS'}</span>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Filter Bar */}
      <div className="p-4 bg-charcoal/80 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative sm:col-span-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by filename..."
            className="w-full bg-obsidian border border-white/10 p-2.5 pl-9 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
          />
          <Search className="w-4 h-4 text-concrete absolute left-3 top-3" />
        </div>

        <div>
          <select
            value={selectedFolder}
            onChange={(e) => setSelectedFolder(e.target.value)}
            className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
          >
            <option value="ALL">ALL FOLDERS</option>
            <option value="Projects">Projects</option>
            <option value="General">General Site Assets</option>
            <option value="Team">Team</option>
          </select>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredMedia.map((item) => (
          <div
            key={item.id}
            className="bg-charcoal border border-white/10 overflow-hidden group hover:border-gold/50 transition-colors flex flex-col justify-between"
          >
            <div className="relative aspect-square w-full bg-obsidian">
              <Image src={item.downloadUrl} alt={item.filename} fill className="object-cover" />
              <div className="absolute inset-0 bg-obsidian/80 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-between">
                <span className="font-mono text-[9px] text-offwhite truncate">{item.filename}</span>
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    onClick={() => handleCopyUrl(item)}
                    title="Copy Download URL"
                    className="p-1.5 bg-obsidian hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 transition-colors"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href={item.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open original"
                    className="p-1.5 bg-obsidian hover:bg-gold hover:text-obsidian text-offwhite border border-white/10 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => handleDelete(item.id, item.filename)}
                    title="Delete"
                    className="p-1.5 bg-obsidian hover:bg-rose-900 text-rose-400 border border-white/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-2.5 font-mono text-[10px] space-y-0.5 border-t border-white/5 bg-charcoal/90">
              <span className="text-offwhite block truncate">{item.filename}</span>
              <div className="flex items-center justify-between text-concrete">
                <span>{formatBytes(item.size)}</span>
                <span>{item.folder}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
