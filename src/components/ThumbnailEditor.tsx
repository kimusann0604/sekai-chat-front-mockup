'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface ThumbnailEditorProps {
  availableImages: string[];
  characterName: string;
  characterTagline: string;
  onSave: (dataUrl: string) => void;
  onClose: () => void;
  t: (key: string) => string;
}

const CANVAS_W = 600;
const CANVAS_H = 800;

const TEXT_COLORS = [
  '#FFFFFF', '#000000', '#FF4B4B', '#FFB800',
  '#00C853', '#2979FF', '#AA00FF', '#FF6D00',
];

type TextPosition = 'top' | 'center' | 'bottom';

type FrameType = 'none' | 'simple' | 'rounded' | 'gradient' | 'sparkle' | 'film';

const FRAMES: { key: FrameType; labelKey: string }[] = [
  { key: 'none', labelKey: 'creator.upload.thumbnailEditor.frameNone' },
  { key: 'simple', labelKey: 'creator.upload.thumbnailEditor.frameSimple' },
  { key: 'rounded', labelKey: 'creator.upload.thumbnailEditor.frameRounded' },
  { key: 'gradient', labelKey: 'creator.upload.thumbnailEditor.frameGradient' },
  { key: 'sparkle', labelKey: 'creator.upload.thumbnailEditor.frameSparkle' },
  { key: 'film', labelKey: 'creator.upload.thumbnailEditor.frameFilm' },
];

type Step = 'select' | 'edit' | 'preview';

export default function ThumbnailEditor({
  availableImages,
  characterName,
  characterTagline,
  onSave,
  onClose,
  t,
}: ThumbnailEditorProps) {
  const [step, setStep] = useState<Step>('select');
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);

  // Edit state
  const [zoom, setZoom] = useState(1.0);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);

  // Text overlay
  const [textContent, setTextContent] = useState('');
  const [fontSize, setFontSize] = useState(32);
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [textPosition, setTextPosition] = useState<TextPosition>('bottom');
  const [textShadow, setTextShadow] = useState(true);

  // Frame
  const [frameType, setFrameType] = useState<FrameType>('none');

  // Canvas refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  // Drag state
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  // Touch state for pinch zoom
  const lastPinchDist = useRef<number | null>(null);

  // Upload ref
  const uploadRef = useRef<HTMLInputElement>(null);

  // Load image when selected
  useEffect(() => {
    if (!selectedImage) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setLoadedImg(img);
      // Reset transforms
      setZoom(1.0);
      setPanX(0);
      setPanY(0);
    };
    img.src = selectedImage;
  }, [selectedImage]);

  // Draw canvas
  const drawCanvas = useCallback((canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // Calculate cover-fit dimensions
    const imgRatio = img.width / img.height;
    const canvasRatio = CANVAS_W / CANVAS_H;

    let drawW: number, drawH: number;
    if (imgRatio > canvasRatio) {
      drawH = CANVAS_H * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = CANVAS_W * zoom;
      drawH = drawW / imgRatio;
    }

    const x = (CANVAS_W - drawW) / 2 + panX;
    const y = (CANVAS_H - drawH) / 2 + panY;

    // Draw image
    ctx.save();
    if (frameType === 'rounded') {
      const r = 40;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(CANVAS_W - r, 0);
      ctx.quadraticCurveTo(CANVAS_W, 0, CANVAS_W, r);
      ctx.lineTo(CANVAS_W, CANVAS_H - r);
      ctx.quadraticCurveTo(CANVAS_W, CANVAS_H, CANVAS_W - r, CANVAS_H);
      ctx.lineTo(r, CANVAS_H);
      ctx.quadraticCurveTo(0, CANVAS_H, 0, CANVAS_H - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.clip();
    }
    ctx.drawImage(img, x, y, drawW, drawH);
    ctx.restore();

    // Draw frame
    drawFrame(ctx, frameType);

    // Draw text overlay
    if (textContent.trim()) {
      drawText(ctx, textContent, fontSize, textColor, textPosition, textShadow);
    }
  }, [zoom, panX, panY, frameType, textContent, fontSize, textColor, textPosition, textShadow]);

  // Redraw on state changes
  useEffect(() => {
    if (!canvasRef.current || !loadedImg) return;
    drawCanvas(canvasRef.current, loadedImg);
  }, [drawCanvas, loadedImg]);

  // Draw preview
  useEffect(() => {
    if (step !== 'preview' || !previewCanvasRef.current || !loadedImg) return;
    drawCanvas(previewCanvasRef.current, loadedImg);
  }, [step, drawCanvas, loadedImg]);

  // Mouse handlers for pan
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setPanX(prev => prev + dx);
    setPanY(prev => prev + dy);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      isDragging.current = true;
      lastPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      isDragging.current = false;
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      lastPinchDist.current = dist;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    if (e.touches.length === 1 && isDragging.current) {
      const dx = e.touches[0].clientX - lastPos.current.x;
      const dy = e.touches[0].clientY - lastPos.current.y;
      lastPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      setPanX(prev => prev + dx);
      setPanY(prev => prev + dy);
    } else if (e.touches.length === 2 && lastPinchDist.current !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = dist / lastPinchDist.current;
      lastPinchDist.current = dist;
      setZoom(prev => Math.min(3.0, Math.max(1.0, prev * scale)));
    }
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    lastPinchDist.current = null;
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    setZoom(prev => Math.min(3.0, Math.max(1.0, prev + delta)));
  };

  // Handle new upload
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSelectedImage(url);
    setStep('edit');
    e.target.value = '';
  };

  // Save
  const handleSave = () => {
    if (!previewCanvasRef.current) return;
    const dataUrl = previewCanvasRef.current.toDataURL('image/png');
    onSave(dataUrl);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full mx-4 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              {t('creator.upload.thumbnailEditor.title')}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {/* Step indicator */}
          <div className="flex gap-2 mt-3">
            {(['select', 'edit', 'preview'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-1.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === s ? 'bg-teal-500 text-white' :
                  (['select', 'edit', 'preview'].indexOf(step) > i) ? 'bg-teal-100 text-teal-700' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {i + 1}
                </div>
                <span className={`text-xs ${step === s ? 'text-teal-700 font-medium' : 'text-gray-400'}`}>
                  {s === 'select' ? t('creator.upload.thumbnailEditor.selectImage') :
                   s === 'edit' ? t('creator.upload.thumbnailEditor.edit') :
                   t('creator.upload.thumbnailEditor.preview')}
                </span>
                {i < 2 && <div className="w-4 h-px bg-gray-200 mx-1" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1">
          {/* Step 1: Select Image */}
          {step === 'select' && (
            <div className="p-6">
              {/* Upload new */}
              <button
                type="button"
                onClick={() => uploadRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-300 hover:border-teal-400 rounded-xl p-6 text-center cursor-pointer transition-colors mb-4"
              >
                <svg className="w-10 h-10 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm font-medium text-teal-600">{t('creator.upload.thumbnailEditor.uploadNew')}</p>
              </button>

              <input
                ref={uploadRef}
                type="file"
                accept=".png,.jpg,.jpeg,.gif"
                onChange={handleUpload}
                className="hidden"
              />

              {/* Available images */}
              {availableImages.length > 0 && (
                <>
                  <p className="text-sm text-gray-500 mb-3">{t('creator.upload.thumbnailEditor.orChoose')}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {availableImages.map((url, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => { setSelectedImage(url); setStep('edit'); }}
                        className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImage === url ? 'border-teal-500 ring-2 ring-teal-200' : 'border-gray-200 hover:border-teal-300'
                        }`}
                      >
                        <img src={url} alt={`Image ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </>
              )}

              {availableImages.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-4">{t('creator.upload.thumbnailEditor.noImages')}</p>
              )}

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  {t('creator.upload.thumbnailEditor.cancel')}
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Edit */}
          {step === 'edit' && loadedImg && (
            <div className="p-6 space-y-4">
              {/* Canvas */}
              <div className="relative mx-auto bg-gray-100 rounded-lg overflow-hidden"
                style={{ width: '100%', maxWidth: 300, aspectRatio: '3/4' }}
              >
                <canvas
                  ref={canvasRef}
                  width={CANVAS_W}
                  height={CANVAS_H}
                  className="w-full h-full cursor-grab active:cursor-grabbing"
                  style={{ touchAction: 'none' }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onWheel={handleWheel}
                />
                <p className="absolute bottom-2 left-0 right-0 text-center text-xs text-white/70 pointer-events-none">
                  {t('creator.upload.thumbnailEditor.dragToReposition')}
                </p>
              </div>

              {/* Zoom slider */}
              <div>
                <label className="flex items-center justify-between text-sm text-gray-700 mb-1">
                  <span>{t('creator.upload.thumbnailEditor.zoom')}</span>
                  <span className="text-gray-400">{zoom.toFixed(1)}x</span>
                </label>
                <input
                  type="range"
                  min={1.0}
                  max={3.0}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-teal-500"
                />
              </div>

              {/* Text Overlay */}
              <div className="border border-gray-200 rounded-xl p-4 space-y-3">
                <p className="text-sm font-medium text-gray-700">{t('creator.upload.thumbnailEditor.textOverlay')}</p>

                <input
                  type="text"
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  placeholder={t('creator.upload.thumbnailEditor.textPlaceholder')}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />

                {/* Font size */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-20">{t('creator.upload.thumbnailEditor.fontSize')}</span>
                  <input
                    type="range"
                    min={16}
                    max={64}
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="flex-1 accent-teal-500"
                  />
                  <span className="text-xs text-gray-400 w-8 text-right">{fontSize}px</span>
                </div>

                {/* Color picker */}
                <div>
                  <span className="text-xs text-gray-500 block mb-1.5">{t('creator.upload.thumbnailEditor.textColor')}</span>
                  <div className="flex gap-2">
                    {TEXT_COLORS.map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setTextColor(c)}
                        className={`w-7 h-7 rounded-full border-2 transition-all ${
                          textColor === c ? 'border-teal-500 scale-110' : 'border-gray-200'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>

                {/* Position */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-20">{t('creator.upload.thumbnailEditor.textPosition')}</span>
                  <div className="flex gap-1 flex-1">
                    {(['top', 'center', 'bottom'] as TextPosition[]).map(pos => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => setTextPosition(pos)}
                        className={`flex-1 py-1.5 text-xs rounded-lg border transition-all ${
                          textPosition === pos
                            ? 'border-teal-500 bg-teal-50 text-teal-700 font-medium'
                            : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        {t(`creator.upload.thumbnailEditor.textPosition${pos.charAt(0).toUpperCase() + pos.slice(1)}`)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shadow toggle */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={textShadow}
                    onChange={(e) => setTextShadow(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-xs text-gray-600">{t('creator.upload.thumbnailEditor.textShadow')}</span>
                </label>
              </div>

              {/* Frame */}
              <div className="border border-gray-200 rounded-xl p-4">
                <p className="text-sm font-medium text-gray-700 mb-3">{t('creator.upload.thumbnailEditor.frame')}</p>
                <div className="grid grid-cols-3 gap-2">
                  {FRAMES.map(f => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setFrameType(f.key)}
                      className={`py-2 px-3 text-xs rounded-lg border transition-all ${
                        frameType === f.key
                          ? 'border-teal-500 bg-teal-50 text-teal-700 font-medium'
                          : 'border-gray-200 text-gray-500 hover:border-gray-300'
                      }`}
                    >
                      {t(f.labelKey)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  {t('creator.upload.thumbnailEditor.back')}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('preview')}
                  className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
                >
                  {t('creator.upload.thumbnailEditor.next')}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {step === 'preview' && loadedImg && (
            <div className="p-6 space-y-4">
              <div className="text-center mb-2">
                <p className="text-sm font-medium text-gray-700">{t('creator.upload.thumbnailEditor.previewTitle')}</p>
                <p className="text-xs text-gray-400">{t('creator.upload.thumbnailEditor.previewDesc')}</p>
              </div>

              {/* Card mockup */}
              <div className="max-w-[220px] mx-auto rounded-xl overflow-hidden shadow-lg border border-gray-100">
                <div className="relative aspect-[3/4] bg-gray-100">
                  <canvas
                    ref={previewCanvasRef}
                    width={CANVAS_W}
                    height={CANVAS_H}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-3 bg-white">
                  <p className="text-xs text-gray-400 mb-0.5">by Creator</p>
                  <p className="text-sm font-bold text-gray-900 truncate">{characterName || 'Character Name'}</p>
                  {characterTagline && (
                    <p className="text-xs text-gray-600 truncate mt-0.5">{characterTagline}</p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-2 border-t border-gray-100 pt-2">
                    <span>1.2K</span>
                    <span>348</span>
                    <span>42</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('edit')}
                  className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  {t('creator.upload.thumbnailEditor.back')}
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
                >
                  {t('creator.upload.thumbnailEditor.save')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Frame drawing functions ---

function drawFrame(ctx: CanvasRenderingContext2D, frameType: FrameType) {
  const w = CANVAS_W;
  const h = CANVAS_H;

  switch (frameType) {
    case 'simple': {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 16;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      break;
    }
    case 'rounded': {
      // rounded clip already applied, just draw the border
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      const r = 40;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(w - r, 0);
      ctx.quadraticCurveTo(w, 0, w, r);
      ctx.lineTo(w, h - r);
      ctx.quadraticCurveTo(w, h, w - r, h);
      ctx.lineTo(r, h);
      ctx.quadraticCurveTo(0, h, 0, h - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'gradient': {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.8)');
      grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.8)');
      grad.addColorStop(1, 'rgba(236, 72, 153, 0.8)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 12;
      ctx.strokeRect(6, 6, w - 12, h - 12);
      break;
    }
    case 'sparkle': {
      // Golden border + corner sparkles
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      // Draw corner stars
      const starPositions = [
        [20, 20], [w - 20, 20], [20, h - 20], [w - 20, h - 20],
        [w / 2, 15], [w / 2, h - 15], [15, h / 2], [w - 15, h / 2],
      ];
      ctx.fillStyle = '#FFD700';
      for (const [sx, sy] of starPositions) {
        drawStar(ctx, sx, sy, 6, 3, 4);
      }
      break;
    }
    case 'film': {
      // Film strip holes
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, w, 30);
      ctx.fillRect(0, h - 30, w, 30);
      ctx.fillStyle = '#FFFFFF';
      const holeSize = 16;
      const holeGap = 36;
      for (let x = 18; x < w; x += holeGap) {
        // Top
        roundRect(ctx, x, 7, holeSize, holeSize, 3);
        ctx.fill();
        // Bottom
        ctx.beginPath();
        roundRect(ctx, x, h - 23, holeSize, holeSize, 3);
        ctx.fill();
      }
      break;
    }
    default:
      break;
  }
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, innerR: number, points: number) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  size: number,
  color: string,
  position: TextPosition,
  shadow: boolean,
) {
  ctx.font = `bold ${size}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = color;

  let y: number;
  switch (position) {
    case 'top':
      y = size + 40;
      break;
    case 'center':
      y = CANVAS_H / 2 + size / 3;
      break;
    case 'bottom':
    default:
      y = CANVAS_H - 40;
      break;
  }

  if (shadow) {
    ctx.shadowColor = 'rgba(0,0,0,0.7)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
  }

  ctx.fillText(text, CANVAS_W / 2, y, CANVAS_W - 40);

  // Reset shadow
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}
