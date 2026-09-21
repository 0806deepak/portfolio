import React, { useState, useRef, useEffect } from 'react';
import { Sliders, Upload, Download, Sparkles, Copy, Check, ShieldCheck, Cloud, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { sound } from '../utils/audio';
import { encryptData } from '../utils/crypto';

interface PhotoEditorModalProps {
  currentAvatar: string;
  onUpdateAvatar: (newAvatarSrc: string) => void;
  onClose: () => void;
}

export const PhotoEditorModal: React.FC<PhotoEditorModalProps> = ({ currentAvatar, onUpdateAvatar, onClose }) => {
  const [imageSrc, setImageSrc] = useState<string>(currentAvatar);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(105);
  const [saturation, setSaturation] = useState<number>(100);
  const [glowIntensity, setGlowIntensity] = useState<number>(30);
  const [glowColor, setGlowColor] = useState<string>('#d97706');
  const [targetResolution, setTargetResolution] = useState<'4k' | 'fhd' | 'portrait' | 'avatar'>('portrait');
  const [copiedB64, setCopiedB64] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Resolution map
  const resolutionMap = {
    '4k': { w: 3840, h: 2160, label: '4K UHD (3840 × 2160)' },
    'fhd': { w: 1920, h: 1080, label: 'Full HD (1920 × 1080)' },
    'portrait': { w: 800, h: 1000, label: 'Portrait Figure (800 × 1000)' },
    'avatar': { w: 512, h: 512, label: 'Square Avatar (512 × 512)' },
  };

  const applyEnhancements = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const res = resolutionMap[targetResolution];
      canvas.width = res.w;
      canvas.height = res.h;

      // Draw background glow if requested
      ctx.clearRect(0, 0, res.w, res.h);
      if (glowIntensity > 0) {
        const radGlow = ctx.createRadialGradient(
          res.w / 2, res.h / 2, 20,
          res.w / 2, res.h / 2, res.w * 0.45
        );
        radGlow.addColorStop(0, `${glowColor}${Math.round((glowIntensity / 100) * 200).toString(16).padStart(2, '0')}`);
        radGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = radGlow;
        ctx.fillRect(0, 0, res.w, res.h);
      }

      // Apply CSS Filters directly on context
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;

      // Scale to fit or cover
      const hRatio = res.w / img.width;
      const vRatio = res.h / img.height;
      const ratio = Math.min(hRatio, vRatio);
      const centerShiftX = (res.w - img.width * ratio) / 2;
      const centerShiftY = (res.h - img.height * ratio) / 2;

      ctx.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShiftX, centerShiftY, img.width * ratio, img.height * ratio
      );
    };
    img.src = imageSrc;
  };

  useEffect(() => {
    applyEnhancements();
  }, [imageSrc, brightness, contrast, saturation, glowIntensity, glowColor, targetResolution]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    sound.playClick();
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setImageSrc(event.target.result);
        setStatusMessage(`Loaded image: ${file.name} (${Math.round(file.size / 1024)} KB)`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSetLiveAvatar = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    sound.playSuccess();
    const dataUrl = canvas.toDataURL('image/png', 0.95);
    onUpdateAvatar(dataUrl);
    setStatusMessage('Updated live hero portrait with enhanced output!');
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  const handleCopyBase64 = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    sound.playClick();
    const dataUrl = canvas.toDataURL('image/png', 0.9);
    navigator.clipboard.writeText(dataUrl);
    setCopiedB64(true);
    setStatusMessage('Base64 image URI copied to system clipboard!');
    setTimeout(() => setCopiedB64(false), 2500);
  };

  const handleEncryptAndSave = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsProcessing(true);
    setStatusMessage('Encrypting photo into client vault via AES-GCM 256-bit...');
    try {
      const dataUrl = canvas.toDataURL('image/png', 0.9);
      const encrypted = await encryptData(dataUrl, 'DEEPAK_PORTFOLIO_VAULT_KEY_2026');
      localStorage.setItem('deepak_custom_avatar_encrypted', JSON.stringify(encrypted));
      sound.playSuccess();
      setStatusMessage('Encrypted with AES-GCM 256-bit and saved to secure offline local vault!');
    } catch {
      setStatusMessage('Encryption failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md" onClick={onClose}>
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
              Photo Enhancer & 4K Web Resizer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 text-sm cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Status Alert */}
        {statusMessage && (
          <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-mono text-amber-900 flex items-center gap-2 animate-fadeIn">
            <Sparkles className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Canvas Preview */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl bg-slate-100 border border-slate-200 p-4 min-h-[360px] relative overflow-hidden">
            <canvas
              ref={canvasRef}
              className="max-h-[380px] max-w-full object-contain rounded-xl shadow-md border border-slate-200 bg-white"
            />

            <div className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-700 bg-white/90 px-2 py-1 rounded shadow-xs border border-slate-200">
              {resolutionMap[targetResolution].label}
            </div>
          </div>

          {/* Right Controls */}
          <div className="lg:col-span-6 space-y-4 text-xs font-mono">
            {/* Upload Button */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 flex items-center justify-center gap-2 cursor-pointer transition-colors font-medium"
              >
                <Upload className="w-4 h-4 text-amber-600" />
                <span>Upload Custom Photo (PNG / JPEG / WebP)</span>
              </button>
            </div>

            {/* Resolution Selector */}
            <div>
              <label className="block text-slate-600 mb-1.5 font-medium">Target Web Resolution Preset:</label>
              <div className="grid grid-cols-2 gap-2">
                {(['portrait', 'avatar', 'fhd', '4k'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      sound.playClick();
                      setTargetResolution(r);
                    }}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] transition-all cursor-pointer ${
                      targetResolution === r
                        ? 'bg-slate-900 text-white font-bold border-slate-900 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {r === 'portrait' && 'Portrait (800×1000)'}
                    {r === 'avatar' && 'Avatar (512×512)'}
                    {r === 'fhd' && 'Full HD (1080p)'}
                    {r === '4k' && '4K UHD (2160p)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Enhancement Sliders */}
            <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Exposure / Brightness</span>
                  <span className="font-semibold">{brightness}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="160"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Contrast Lift</span>
                  <span className="font-semibold">{contrast}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="160"
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Color Saturation</span>
                  <span className="font-semibold">{saturation}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="180"
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Soft Rim Glow</span>
                  <span className="font-semibold">{glowIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={glowIntensity}
                  onChange={(e) => setGlowIntensity(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="text-slate-600">Aura Color:</span>
                {['#d97706', '#e11d48', '#0284c7', '#7c3aed', '#10b981'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setGlowColor(c)}
                    className={`w-5 h-5 rounded-full border ${glowColor === c ? 'scale-125 border-slate-900 ring-2 ring-slate-400' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleSetLiveAvatar}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Apply as Live Profile Photo</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopyBase64}
                  className="py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer text-[11px] font-medium"
                >
                  {copiedB64 ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedB64 ? 'Copied B64!' : 'Copy Base64'}</span>
                </button>

                <button
                  onClick={handleEncryptAndSave}
                  disabled={isProcessing}
                  className="py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer text-[11px] font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Encrypt & Save Vault</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
