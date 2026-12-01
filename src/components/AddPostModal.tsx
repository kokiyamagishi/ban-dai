import React, { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, Send, X } from 'lucide-react';
import { LAOS_PRESET_PHOTOS } from '../data/presetPhotos';
import { UI_TEXT } from '../i18n';
import { AuthorRelation, Language, Village, VillagePost, VillageTag } from '../types';

interface AddPostModalProps {
  village: Village;
  language: Language;
  onClose: () => void;
  onSubmit: (villageId: string, post: Omit<VillagePost, 'id' | 'likes' | 'createdAt'>) => void;
}

const ALL_RELATIONS: AuthorRelation[] = ['native', 'resident', 'family', 'visitor'];
const ALL_TAGS: VillageTag[] = [
  'nature',
  'food',
  'craft',
  'temple',
  'river',
  'coffee',
  'festival',
  'mountain',
];

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 960;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => resolve(String(reader.result));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const AddPostModal: React.FC<AddPostModalProps> = ({
  village,
  language,
  onClose,
  onSubmit,
}) => {
  const t = UI_TEXT[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [authorName, setAuthorName] = useState('');
  const [relation, setRelation] = useState<AuthorRelation>('native');
  const [text, setText] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);
  const [selectedTags, setSelectedTags] = useState<VillageTag[]>([]);

  const toggleTag = (tag: VillageTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setPhotoUrl(dataUrl);
    } catch {
      // ignore read failure
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(village.id, {
      authorName: authorName.trim() || (language === 'lo' ? 'ຄົນຮັກບ້ານເກີດ' : language === 'ja' ? '匿名さん' : 'Anonymous'),
      relation,
      text: text.trim(),
      photoUrl,
      tags: selectedTags,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-[#faf8f3] shadow-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#14532d]/10 bg-white px-5 py-4">
          <div>
            <h2 className="text-base font-extrabold text-[#14532d]">{t.postModalTitle}</h2>
            <p className="text-xs font-medium text-[#5c685f]">
              {village.name[language]} ({village.name.lo})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5c685f] hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="custom-scroll flex-1 space-y-4 overflow-y-auto p-5">
          {/* Nickname */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#2b382f]">
              {t.authorNameLabel}
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder={t.authorNamePlaceholder}
              className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2.5 text-sm text-[#1c241e] focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/15"
            />
          </div>

          {/* Relation */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2b382f]">
              {t.relationLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ALL_RELATIONS.map((rel) => (
                <button
                  key={rel}
                  type="button"
                  onClick={() => setRelation(rel)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    relation === rel
                      ? 'border-[#14532d] bg-[#14532d] text-white shadow-xs'
                      : 'border-[#14532d]/15 bg-white text-[#344237] hover:bg-[#14532d]/5'
                  }`}
                >
                  {t.relations[rel]}
                </button>
              ))}
            </div>
          </div>

          {/* Story textarea */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#2b382f]">
              {t.storyLabel} *
            </label>
            <textarea
              required
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.storyPlaceholder}
              className="w-full resize-none rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1c241e] focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/15"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2b382f]">
              {t.tagsLabel}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#d9822b] text-white shadow-xs'
                        : 'border border-[#14532d]/15 bg-white text-[#344237] hover:bg-[#14532d]/5'
                    }`}
                  >
                    #{t.tags[tag]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo upload + presets */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2b382f]">
              {t.photoLabel}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {photoUrl ? (
              <div className="relative overflow-hidden rounded-xl border border-[#14532d]/15">
                <img src={photoUrl} alt="Preview" className="max-h-44 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotoUrl(undefined)}
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#14532d]/25 bg-white py-4 text-xs font-bold text-[#14532d] transition hover:border-[#14532d] hover:bg-[#14532d]/5"
              >
                <Camera className="h-4 w-4" />
                <span>{t.photoUploadHint}</span>
              </button>
            )}

            {/* Scenic quick presets */}
            <div className="mt-2.5">
              <p className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-[#6b756d]">
                <ImageIcon className="h-3 w-3" />
                <span>{t.photoOrPreset}</span>
              </p>
              <div className="grid grid-cols-3 gap-2">
                {LAOS_PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPhotoUrl(preset.url)}
                    className={`group relative overflow-hidden rounded-lg border-2 text-left transition ${
                      photoUrl === preset.url
                        ? 'border-[#d9822b] ring-2 ring-[#d9822b]/30'
                        : 'border-transparent hover:border-[#14532d]/40'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label[language]}
                      className="h-14 w-full object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 truncate bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                      {preset.label[language]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          </div>

          {/* Sticky Submit bar */}
          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#14532d]/10 bg-white px-5 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-xs font-bold text-[#5c685f] hover:bg-black/5"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={!text.trim()}
              className="flex items-center gap-2 rounded-xl bg-[#14532d] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#1b6b46] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.submitPost}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
