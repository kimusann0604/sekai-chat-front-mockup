'use client';

import { useState, useRef, useCallback } from 'react';
import { Character } from '@/lib/api';
import { Locale } from '@/lib/i18n';
import ThumbnailEditor from './ThumbnailEditor';

interface CreatorFormProps {
  initialData?: Character;
  onSubmit: (data: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>) => void;
  t: (key: string) => string;
  submitLabel?: string;
  locale?: Locale;
}

const MAX_IMAGES = 6;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/gif'];
const MAX_PDFS = 3;
const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_PDF_TYPES = ['application/pdf'];

export default function CreatorForm({ initialData, onSubmit, t, submitLabel, locale }: CreatorFormProps) {
  // Guideline consent state
  const [guidelineAccepted, setGuidelineAccepted] = useState(false);
  const [guidelineChecked, setGuidelineChecked] = useState(false);

  // Thumbnail state
  const [thumbnail, setThumbnail] = useState<string>(initialData?.thumbnailUrl || '');
  const thumbnailInputRef = useRef<HTMLInputElement>(null);

  // PDF state
  const [pdfs, setPdfs] = useState<{ name: string; url: string }[]>(
    initialData?.pdfUrls
      ? initialData.pdfUrls.map(url => ({ name: url.split('/').pop() || url, url }))
      : []
  );
  const pdfInputRef = useRef<HTMLInputElement>(null);

  // Multi-image state
  const [images, setImages] = useState<string[]>(initialData?.imageUrl ? [initialData.imageUrl] : []);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form data state
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    tagline: initialData?.tagline || '',
    profile: initialData?.profile || '',
    personality: initialData?.personality || '',
    voiceSetting: initialData?.voiceSetting || 'female' as const,
    extendedSettings: initialData?.extendedSettings || '',
    isPublished: initialData?.isPublished || false,
  });

  // Tags state
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [tagInput, setTagInput] = useState('');

  // Pricing state
  const [priceType, setPriceType] = useState<'free' | 'paid'>(initialData?.priceType || 'free');
  const [price, setPrice] = useState<number>(initialData?.price || 0);

  // Thumbnail editor state
  const [showThumbnailEditor, setShowThumbnailEditor] = useState(false);

  // Validation state
  const [tagsError, setTagsError] = useState(false);

  // --- Image handling ---
  const processFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter(f => {
      if (!ACCEPTED_TYPES.includes(f.type)) return false;
      if (f.size > MAX_FILE_SIZE) return false;
      return true;
    });

    setImages(prev => {
      const remaining = MAX_IMAGES - prev.length;
      const toAdd = validFiles.slice(0, remaining);
      const newUrls = toAdd.map(f => URL.createObjectURL(f));
      return [...prev, ...newUrls];
    });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
      e.target.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      processFiles(e.dataTransfer.files);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  // --- Thumbnail handling ---
  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && ACCEPTED_TYPES.includes(file.type) && file.size <= MAX_FILE_SIZE) {
      setThumbnail(URL.createObjectURL(file));
    }
    e.target.value = '';
  };

  // --- PDF handling ---
  const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);
      const validFiles = fileArray.filter(f => {
        if (!ACCEPTED_PDF_TYPES.includes(f.type)) return false;
        if (f.size > MAX_PDF_SIZE) return false;
        return true;
      });
      setPdfs(prev => {
        const remaining = MAX_PDFS - prev.length;
        const toAdd = validFiles.slice(0, remaining);
        return [...prev, ...toAdd.map(f => ({ name: f.name, url: URL.createObjectURL(f) }))];
      });
      e.target.value = '';
    }
  };

  const removePdf = (index: number) => {
    setPdfs(prev => prev.filter((_, i) => i !== index));
  };

  // --- Tags handling ---
  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const trimmed = tagInput.trim();
      if (trimmed && !tags.includes(trimmed)) {
        setTags(prev => [...prev, trimmed]);
        setTagsError(false);
      }
      setTagInput('');
    }
  };

  const removeTag = (index: number) => {
    setTags(prev => prev.filter((_, i) => i !== index));
  };

  // --- Form submission ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (tags.length === 0) {
      setTagsError(true);
      return;
    }

    if (priceType === 'paid' && price <= 0) {
      return;
    }

    onSubmit({
      ...formData,
      imageUrl: images[0] || '/characters/1-1.蒼井-セイラ-nomal.png',
      thumbnailUrl: thumbnail || undefined,
      pdfUrls: pdfs.length > 0 ? pdfs.map(p => p.url) : undefined,
      tags,
      tagline: formData.tagline,
      priceType,
      price: priceType === 'paid' ? price : undefined,
    });
  };

  // --- Guideline consent section ---
  if (!guidelineAccepted) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-50 mb-4">
            <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">{t('creator.upload.guidelineTitle')}</h2>
        </div>

        <div className="border border-gray-200 rounded-xl p-6 bg-gray-50 max-h-64 overflow-y-auto">
          <p className="text-gray-700 whitespace-pre-line text-sm leading-relaxed">
            {t('creator.upload.guidelineText')}
          </p>
        </div>

        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={guidelineChecked}
            onChange={(e) => setGuidelineChecked(e.target.checked)}
            className="mt-0.5 w-5 h-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
            {t('creator.upload.guidelineAgree')}
          </span>
        </label>

        <button
          type="button"
          disabled={!guidelineChecked}
          onClick={() => setGuidelineAccepted(true)}
          className="w-full btn-gradient py-4 text-lg disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t('creator.upload.guidelineProceed')}
        </button>
      </div>
    );
  }

  // --- Main form ---
  return (
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-8">
      {/* 2-column layout: images left, form right on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-8">
        {/* Left column: Image upload grid */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('creator.upload.images')}
            <span className="text-gray-400 ml-2 font-normal">({t('creator.upload.imagesHint')})</span>
          </label>

          {/* Image grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-3">
            {images.map((url, index) => (
              <div key={index} className="relative aspect-[3/4] rounded-lg overflow-hidden border border-gray-200 group">
                <img
                  src={url}
                  alt={`Image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Main badge */}
                {index === 0 && (
                  <span className="absolute top-1 left-1 bg-teal-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    {t('creator.upload.mainImage')}
                  </span>
                )}
                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}

            {/* Add more slot */}
            {images.length < MAX_IMAGES && (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`aspect-[3/4] rounded-lg border-2 border-dashed cursor-pointer flex flex-col items-center justify-center transition-colors ${
                  isDragOver
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-300 hover:border-teal-400 hover:bg-gray-50'
                }`}
              >
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-xs text-gray-500 mt-1">{t('creator.upload.addMore')}</span>
              </div>
            )}
          </div>

          {/* Drop zone hint when no images */}
          {images.length === 0 && (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragOver
                  ? 'border-teal-500 bg-teal-50'
                  : 'border-gray-300 hover:border-teal-400'
              }`}
            >
              <svg className="w-12 h-12 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-gray-600">{t('creator.upload.dragDrop')}</p>
            </div>
          )}

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.gif"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />

          {/* PDF upload section */}
          <div className="mt-6 border border-gray-200 rounded-xl p-4 bg-white">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('creator.upload.pdfUpload')}
            </label>
            <p className="text-xs text-gray-400 mb-3">{t('creator.upload.pdfUploadHint')}</p>

            {/* PDF file list */}
            {pdfs.length > 0 && (
              <div className="space-y-2 mb-3">
                {pdfs.map((pdf, index) => (
                  <div key={index} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                    {/* PDF icon */}
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 3.5L18.5 8H14V3.5zM6 20V4h7v5a1 1 0 001 1h5v10H6z"/>
                      <text x="7" y="17" fontSize="5" fontWeight="bold" fill="currentColor">PDF</text>
                    </svg>
                    <span className="text-sm text-gray-700 truncate flex-1">{pdf.name}</span>
                    <button
                      type="button"
                      onClick={() => removePdf(index)}
                      className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors flex-shrink-0"
                    >
                      <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add PDF button / drop zone */}
            {pdfs.length < MAX_PDFS && (
              <div
                onClick={() => pdfInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 hover:border-teal-400 rounded-lg p-4 text-center cursor-pointer transition-colors"
              >
                <svg className="w-8 h-8 mx-auto text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <p className="text-xs text-gray-500">{t('creator.upload.pdfAdd')}</p>
              </div>
            )}

            {/* Hidden PDF file input */}
            <input
              ref={pdfInputRef}
              type="file"
              accept=".pdf"
              multiple
              onChange={handlePdfChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Right column: Form fields */}
        <div className="lg:col-span-3 space-y-4 sm:space-y-6">
          {/* Character Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.name')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="input-field"
              required
            />
          </div>

          {/* Tagline */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.tagline')}
              <span className="text-gray-400 ml-2 font-normal">({t('creator.upload.taglineHint')})</span>
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
              className="input-field"
            />
          </div>

          {/* Profile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.profile')}
              <span className="text-gray-400 ml-2 font-normal">({t('creator.upload.profileHint')})</span>
            </label>
            <textarea
              value={formData.profile}
              onChange={(e) => setFormData(prev => ({ ...prev, profile: e.target.value.slice(0, 500) }))}
              className="textarea-field"
              rows={4}
              maxLength={500}
            />
            <p className="text-xs text-gray-400 mt-1">{formData.profile.length}/500</p>
          </div>

          {/* Personality */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.personality')}
            </label>
            <textarea
              value={formData.personality}
              onChange={(e) => setFormData(prev => ({ ...prev, personality: e.target.value }))}
              className="textarea-field"
              rows={3}
            />
          </div>

          {/* Voice Setting */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.voice')}
            </label>
            <select
              value={formData.voiceSetting}
              onChange={(e) => setFormData(prev => ({ ...prev, voiceSetting: e.target.value as 'male' | 'female' | 'neutral' }))}
              className="input-field"
            >
              <option value="female">{t('creator.upload.voiceFemale')}</option>
              <option value="male">{t('creator.upload.voiceMale')}</option>
              <option value="neutral">{t('creator.upload.voiceNeutral')}</option>
            </select>
          </div>

          {/* Extended Settings */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.extended')}
            </label>
            <textarea
              value={formData.extendedSettings}
              onChange={(e) => setFormData(prev => ({ ...prev, extendedSettings: e.target.value }))}
              className="textarea-field"
              rows={2}
              placeholder="好きなもの: ... / 苦手なもの: ..."
            />
          </div>

          {/* Tags (required) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creator.upload.tags')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              className={`input-field ${tagsError ? 'border-red-400 focus:ring-red-500' : ''}`}
              placeholder={t('creator.upload.tagsPlaceholder')}
            />
            <p className="text-xs text-gray-400 mt-1">{t('creator.upload.tagsHint')}</p>
            {tagsError && (
              <p className="text-xs text-red-500 mt-1">
                {locale === 'en' ? 'At least 1 tag is required' : '最低1つのタグが必要です'}
              </p>
            )}
            {/* Tag chips */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full px-3 py-1 text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(index)}
                      className="w-4 h-4 rounded-full hover:bg-teal-200 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Pricing */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t('creator.upload.pricing')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPriceType('free')}
                className={`py-3 px-4 rounded-lg border-2 text-center font-medium transition-all ${
                  priceType === 'free'
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {t('creator.upload.pricingFree')}
              </button>
              <button
                type="button"
                onClick={() => setPriceType('paid')}
                className={`py-3 px-4 rounded-lg border-2 text-center font-medium transition-all ${
                  priceType === 'paid'
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {t('creator.upload.pricingPaid')}
              </button>
            </div>
            {priceType === 'paid' && (
              <div className="mt-3">
                <label className="block text-xs text-gray-500 mb-1">
                  {t('creator.upload.priceAmount')}
                </label>
                <input
                  type="number"
                  value={price || ''}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="input-field"
                  placeholder={t('creator.upload.pricePlaceholder')}
                  min={1}
                  required
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Thumbnail upload section */}
      <div className="border border-gray-200 rounded-xl p-6 bg-white">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('creator.upload.thumbnail')}
        </label>
        <p className="text-xs text-gray-400 mb-3">{t('creator.upload.thumbnailHint')}</p>

        <div className="flex items-center gap-4">
          {/* Thumbnail preview */}
          {thumbnail ? (
            <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0 group">
              <img src={thumbnail} alt="Thumbnail" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setThumbnail('')}
                className="absolute top-0.5 right-0.5 w-5 h-5 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            <div
              onClick={() => thumbnailInputRef.current?.click()}
              className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 hover:border-teal-400 cursor-pointer flex items-center justify-center transition-colors"
            >
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          )}

          {/* Upload button */}
          <button
            type="button"
            onClick={() => thumbnailInputRef.current?.click()}
            className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
          >
            {t('creator.upload.thumbnailUpload')}
          </button>

          {/* Edit thumbnail button */}
          <button
            type="button"
            onClick={() => setShowThumbnailEditor(true)}
            className="flex items-center gap-1.5 text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            {t('creator.upload.thumbnailEdit')}
          </button>
        </div>

        {/* Hidden file input for thumbnail */}
        <input
          ref={thumbnailInputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.gif"
          onChange={handleThumbnailChange}
          className="hidden"
        />
      </div>

      {/* Submit button */}
      <button type="submit" className="w-full btn-gradient py-4 text-lg">
        {submitLabel || t('creator.upload.submit')}
      </button>

      {/* Thumbnail Editor Modal */}
      {showThumbnailEditor && (
        <ThumbnailEditor
          availableImages={images}
          characterName={formData.name}
          characterTagline={formData.tagline}
          onSave={(dataUrl) => { setThumbnail(dataUrl); setShowThumbnailEditor(false); }}
          onClose={() => setShowThumbnailEditor(false)}
          t={t}
        />
      )}
    </form>
  );
}
