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
  const [brightness, setBrightness] = useState<number>(105);
  const [contrast, setContrast] = useState<number>(115);
  const [saturation, setSaturation] = useState<number>(110);
  const [glowIntensity, setGlowIntensity] = useState<number>(50);
  const [glowColor, setGlowColor] = useState<string>('#8b7bff');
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

      ctx.drawImage(img, 0, 0, img.width, img.height, centerShiftX, centerShiftY, img.width * ratio, img.height * ratio);
      ctx.filter = 'none';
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
        setStatusMessage(`Loaded ${file.name} (${Math.round(file.size / 1024)} KB)`);
      }
    };
    reader.readAsDataURL(file);
  };

  const exportWebPBase64 = (): string => {
    const canvas = canvasRef.current;
    if (!canvas) return '';
    return canvas.toDataURL('image/webp', 0.92);
  };

  const handleSetLiveAvatar = () => {
    sound.playClick();
    const b64 = exportWebPBase64();
    if (b64) {
      onUpdateAvatar(b64);
      sound.playSuccess();
      setStatusMessage('Applied updated 4K avatar to Live Portfolio Boot Sequence!');
      setTimeout(() => onClose(), 1200);
    }
  };

  const handleCopyBase64 = () => {
    sound.playClick();
    const fullDataUrl = exportWebPBase64();
    const rawB64 = fullDataUrl.replace(/^data:image\/\w+;base64,/, '');
    navigator.clipboard.writeText(rawB64);
    setCopiedB64(true);
    setStatusMessage('Copied raw Base64 string to clipboard! Ready to paste into Python script or figure_b64.txt.');
    setTimeout(() => setCopiedB64(false), 2500);
  };

  const handleEncryptAndSave = async () => {
    sound.playClick();
    setIsProcessing(true);
    try {
      const b64 = exportWebPBase64();
      const encrypted = await encryptData({ image: b64, res: targetResolution, date: new Date().toISOString() });
      localStorage.setItem('deepak_encrypted_avatar_vault', JSON.stringify(encrypted));
      sound.playSuccess();
      setStatusMessage('Encrypted with AES-GCM 256-bit and saved to secure offline local vault!');
    } catch {
      setStatusMessage('Encryption failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg" onClick={onClose}>
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl p-6 sm:p-8 bg-[#0b0e18] border border-white/20 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#8b7bff]" />
            <h3 className="text-xl sm:text-2xl font-bold text-white font-sans">
              4K Photo Enhancer & Web Resizer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Status Alert */}
        {statusMessage && (
          <div className="mb-4 p-3 rounded-xl bg-[#8b7bff]/15 border border-[#8b7bff]/40 text-xs font-mono text-[#c5bcff] flex items-center gap-2 animate-fadeIn">
            <Sparkles className="w-4 h-4 shrink-0 text-[#8b7bff]" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Canvas Preview */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl bg-[#040508] border border-white/10 p-4 min-h-[360px] relative overflow-hidden">
            <canvas
              ref={canvasRef}
              className="max-h-[380px] max-w-full object-contain rounded-xl shadow-2xl"
            />

            <div className="absolute bottom-3 left-3 text-[10px] font-mono text-white/50 bg-black/70 px-2 py-1 rounded">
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
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4 text-[#8b7bff]" />
                <span>Upload Custom Photo (PNG / JPEG / WebP)</span>
              </button>
            </div>

            {/* Resolution Selector */}
            <div>
              <label className="block text-white/60 mb-1.5">Target Web Resolution Preset:</label>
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
                        ? 'bg-[#8b7bff]/20 border-[#8b7bff] text-white font-bold'
                        : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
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
            <div className="space-y-3 p-3.5 rounded-xl bg-black/40 border border-white/5">
              <div>
                <div className="flex justify-between text-white/70 mb-1">
                  <span>Exposure / Brightness</span>
                  <span>{brightness}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="160"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full accent-[#8b7bff]"
                />
              </div>

              <div>
                <div className="flex justify-between text-white/70 mb-1">
                  <span>Contrast Lift</span>
                  <span>{contrast}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="160"
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full accent-[#8b7bff]"
                />
              </div>

              <div>
                <div className="flex justify-between text-white/70 mb-1">
                  <span>Color Saturation</span>
                  <span>{saturation}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="180"
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full accent-[#8b7bff]"
                />
              </div>

              <div>
                <div className="flex justify-between text-white/70 mb-1">
                  <span>Cyber Rim Glow</span>
                  <span>{glowIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={glowIntensity}
                  onChange={(e) => setGlowIntensity(Number(e.target.value))}
                  className="w-full accent-[#8b7bff]"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="text-white/60">Glow Aura Color:</span>
                {['#8b7bff', '#ff3344', '#38bdf8', '#22c55e'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setGlowColor(c)}
                    className={`w-5 h-5 rounded-full border ${glowColor === c ? 'scale-125 border-white' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleSetLiveAvatar}
                className="w-full py-2.5 rounded-xl bg-[#8b7bff] hover:bg-[#7a68ff] text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_20px_rgba(139,123,255,0.4)]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Apply as Live Portfolio Boot Figure</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopyBase64}
                  className="py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white flex items-center justify-center gap-1.5 cursor-pointer text-[11px]"
                >
                  {copiedB64 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedB64 ? 'Copied B64!' : 'Copy Base64'}</span>
                </button>

                <button
                  onClick={handleEncryptAndSave}
                  disabled={isProcessing}
                  className="py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white flex items-center justify-center gap-1.5 cursor-pointer text-[11px]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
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
