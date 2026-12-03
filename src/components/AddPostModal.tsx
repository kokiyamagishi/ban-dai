import React, { useRef, useState } from 'react';
import { Camera, Send, X } from 'lucide-react';
import { LAOS_PRESET_PHOTOS } from '../data/presetPhotos';
import { UI_TEXT } from '../i18n';
import { AuthorRelation, Language, Village, VillagePost, VillageTag } from '../types';
import { CompressedImageResult, compressVillagePhoto } from '../utils/imageCompress';

interface AddPostModalProps {
  village: Village;
  language: Language;
  onClose: () => void;
  onSubmit: (
    villageId: string,
    post: Omit<VillagePost, 'id' | 'likes' | 'createdAt'>
  ) => Promise<void> | void;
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
  const [photoInfo, setPhotoInfo] = useState<Omit<CompressedImageResult, 'dataUrl'> | null>(null);
  const [selectedTags, setSelectedTags] = useState<VillageTag[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const toggleTag = (tag: VillageTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await compressVillagePhoto(file);
      setPhotoUrl(result.dataUrl);
      setPhotoInfo({
        width: result.width,
        height: result.height,
        sizeKB: result.sizeKB,
        format: result.format,
      });
    } catch {
      // ignore read failure
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit(village.id, {
        authorName:
          authorName.trim() ||
          (language === 'lo' ? 'ຜູ້ໃຫ້ຂໍ້ມູນ' : language === 'ja' ? '匿名' : 'Anonymous'),
        relation,
        text: text.trim(),
        photoUrl,
        tags: selectedTags,
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-lg border border-[#e4e4e0] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.16)] sm:rounded-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e4e4e0] px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-[#18181b]">{t.postModalTitle}</h2>
            <p className="text-xs text-[#52525b]">
              {village.name[language]} ({village.name.lo})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#52525b] hover:bg-[#f7f7f5]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="custom-scroll flex-1 space-y-4 overflow-y-auto p-6">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#52525b]">
                {t.authorNameLabel}
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={t.authorNamePlaceholder}
                className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] focus:border-[#165B3A] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#52525b]">
                {t.relationLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {ALL_RELATIONS.map((rel) => (
                  <button
                    key={rel}
                    type="button"
                    onClick={() => setRelation(rel)}
                    className={`rounded-md border px-3 py-2 text-xs font-medium transition ${
                      relation === rel
                        ? 'border-[#165B3A] bg-[#165B3A] text-white'
                        : 'border-[#e4e4e0] bg-[#f7f7f5] text-[#27272a] hover:border-[#165B3A]'
                    }`}
                  >
                    {t.relations[rel]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#52525b]">
                {t.storyLabel} *
              </label>
              <textarea
                required
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.storyPlaceholder}
                className="w-full resize-none rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm leading-relaxed text-[#18181b] focus:border-[#165B3A] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#52525b]">
                {t.tagsLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_TAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`rounded-md border px-2 py-1 text-xs font-medium transition ${
                        active
                          ? 'border-[#165B3A] bg-[#165B3A] text-white'
                          : 'border-[#e4e4e0] bg-[#f7f7f5] text-[#52525b] hover:border-[#165B3A]'
                      }`}
                    >
                      {t.tags[tag]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#52525b]">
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
                <div className="overflow-hidden rounded-md border border-[#e4e4e0] bg-[#f7f7f5]">
                  <div className="relative">
                    <img src={photoUrl} alt="Preview" className="max-h-44 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoUrl(undefined);
                        setPhotoInfo(null);
                      }}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md border border-[#e4e4e0] bg-white text-[#18181b] shadow-sm"
                    >
                      <X className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                  {photoInfo && (
                    <div className="flex items-center justify-between border-t border-[#e4e4e0] px-3 py-1.5 text-xs text-[#52525b] tabular-nums">
                      <span>
                        {photoInfo.width} × {photoInfo.height} px · {photoInfo.sizeKB} KB
                      </span>
                      <span>{photoInfo.format.toUpperCase()}</span>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-[#a1a1aa] bg-[#f7f7f5] py-4 text-xs font-medium text-[#27272a] transition hover:border-[#165B3A] hover:text-[#165B3A]"
                >
                  <Camera className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.photoUploadHint}</span>
                </button>
              )}

              <div className="mt-3">
                <p className="mb-2 text-xs text-[#71717a]">{t.photoOrPreset}</p>
                <div className="grid grid-cols-3 gap-2">
                  {LAOS_PRESET_PHOTOS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setPhotoUrl(preset.url);
                        setPhotoInfo(null);
                      }}
                      className={`relative overflow-hidden rounded border text-left transition ${
                        photoUrl === preset.url
                          ? 'border-[#165B3A] ring-2 ring-[#165B3A]/25'
                          : 'border-[#e4e4e0] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label[language]}
                        className="h-14 w-full object-cover"
                      />
                      <span className="block truncate bg-white px-1.5 py-1 text-[10px] font-medium text-[#27272a]">
                        {preset.label[language]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#e4e4e0] bg-[#f7f7f5] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#e4e4e0] bg-white px-4 py-2 text-xs font-medium text-[#52525b] hover:bg-[#f7f7f5]"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={!text.trim() || submitting}
              className="flex items-center gap-2 rounded-md bg-[#165B3A] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#11472D] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{t.submitPost}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
