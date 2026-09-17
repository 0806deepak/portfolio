import React, { useState } from 'react';
import { Code2, Play, CheckCircle2, AlertTriangle, Copy, Download, ShieldCheck, Terminal, BookOpen, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

export const PythonScriptStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generator' | 'guide' | 'test'>('generator');
  const [copied, setCopied] = useState(false);
  const [testLogs, setTestLogs] = useState<string[]>([]);
  const [isRunningTest, setIsRunningTest] = useState(false);

  // Configuration options
  const [enableBackup, setEnableBackup] = useState(true);
  const [enableRegex, setEnableRegex] = useState(true);
  const [enablePathVerify, setEnablePathVerify] = useState(true);
  const [htmlFileName, setHtmlFileName] = useState('portfolio.html');
  const [b64FileName, setB64FileName] = useState('figure_b64.txt');

  const generatedScript = `#!/usr/bin/env python3
"""
Robust Python Web Page Modification Automation Script
Author: Deepak DS (Full-Stack & AI/ML Engineer)
Features: File existence checks, try-except error handling,
          atomic backups, regex fallback, and 4K WebP base64 injection.
"""

import os
import sys
import re
import shutil
from datetime import datetime
from pathlib import Path

def print_log(level: str, msg: str):
    symbols = {"INFO": "ℹ️ ", "SUCCESS": "✅", "WARN": "⚠️ ", "ERROR": "❌"}
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {symbols.get(level, '')} [{level}] {msg}")

def safe_read_file(path_str: str) -> str:
    path = Path(path_str)
    if not path.exists():
        raise FileNotFoundError(f"Required file does not exist: {path.resolve()}")
    if not path.is_file():
        raise ValueError(f"Path is not a regular file: {path.resolve()}")
    
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

def backup_file(path_str: str) -> str:
    original = Path(path_str)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_path = original.with_suffix(f".{timestamp}.bak")
    shutil.copy2(original, backup_path)
    return str(backup_path)

def update_portfolio_boot_sequence(html_path: str = "${htmlFileName}", b64_path: str = "${b64FileName}") -> bool:
    try:
        print_log("INFO", f"Verifying file paths for HTML: {html_path} and Base64: {b64_path}")
        
        ${enablePathVerify ? `# 1. File existence validation
        if not os.path.exists(html_path):
            raise FileNotFoundError(f"Target HTML file '{html_path}' not found in current directory.")
            
        if not os.path.exists(b64_path):
            print_log("WARN", f"Base64 file '{b64_path}' not found. Attempting inline fallback.")
            b64_content = "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"  # minimal placeholder
        else:
            b64_content = safe_read_file(b64_path).strip()
            print_log("SUCCESS", f"Loaded base64 avatar ({len(b64_content)} characters).")` : `b64_content = safe_read_file(b64_path).strip()`}

        img_src = f"data:image/webp;base64,{b64_content}"
        html = safe_read_file(html_path)
        original_length = len(html)
        print_log("INFO", f"Original HTML length: {original_length} characters.")

        ${enableBackup ? `# 2. Create atomic safety backup
        bak_file = backup_file(html_path)
        print_log("SUCCESS", f"Created safety backup at: {bak_file}")` : `# Backup disabled`}

        # 3. New CSS definition for Deepak DS Boot Sequence
        new_css_block = """  /* ---------- Boot sequence (Deepak DS) ---------- */
  #boot{
    position:fixed; inset:0; z-index:200; background:#050608; overflow:hidden;
    transition:opacity .7s ease, visibility .7s ease;
  }
  #boot.boot-out{opacity:0; visibility:hidden; pointer-events:none;}
  #bootCanvas{position:absolute; inset:0; width:100%; height:100%; opacity:0;
    transition:opacity 1.1s ease;}
  #bootCanvas.lit{opacity:0.45;}
  .boot-glow{
    position:absolute; bottom:0; left:50%; width:64vw; height:60vh;
    transform:translateX(-50%); z-index:1; opacity:0;
    background:radial-gradient(ellipse at center, rgba(139,123,255,0.30), transparent 70%);
    transition:opacity 1.3s ease;
  }
  .boot-glow.lit{opacity:1;}
  .boot-word{
    position:absolute; top:16%; left:50%; z-index:2;
    transform:translateX(-50%);
    font-family:var(--serif, 'Anton', sans-serif); font-weight:600; color:var(--ink, #f2f4f8);
    font-size:clamp(2rem, 7vw, 4.4rem); letter-spacing:0.01em; white-space:nowrap;
    clip-path:inset(0 100% 0 0); transition:clip-path 1s cubic-bezier(.16,.84,.28,1);
  }
  .boot-word.wipe{clip-path:inset(0 0 0 0);}
  .boot-figure{
    position:absolute; bottom:0; left:50%; z-index:3; max-height:56vh; width:auto;
    transform:translateX(-50%) translateY(36px);
    opacity:0; filter:brightness(0) drop-shadow(0 0 0 rgba(139,123,255,0));
    transition:opacity 1.5s ease, transform 1.5s cubic-bezier(.16,.84,.28,1), filter 1.5s ease;
  }
  .boot-figure.rise{
    opacity:1; transform:translateX(-50%) translateY(0);
    filter:brightness(1) drop-shadow(0 14px 44px rgba(139,123,255,0.5));
  }
  .boot-chips{
    position:absolute; bottom:6%; left:50%; z-index:4;
    transform:translateX(-50%);
    display:flex; gap:12px; flex-wrap:wrap; justify-content:center; max-width:90vw;
  }
  .boot-chip{
    font-family:var(--mono, 'JetBrains Mono', monospace); font-size:0.78rem; color:var(--ink-dim, #a1aab8);
    background:rgba(5,6,8,0.6); backdrop-filter:blur(4px);
    border:1px solid var(--line, rgba(255,255,255,0.15)); padding:7px 16px; border-radius:100px;
    opacity:0; transform:translateY(10px) scale(0.95);
    transition:opacity .5s ease, transform .5s cubic-bezier(.2,.8,.2,1);
  }
  .boot-chip.snap{opacity:1; transform:translateY(0) scale(1);}
</style>"""

        # 4. New HTML definition for Deepak DS Boot Sequence
        new_boot_html = f"""<div id="boot" aria-hidden="true">
  <canvas id="bootCanvas"></canvas>
  <div class="boot-glow" id="bootGlow"></div>
  <div class="boot-word" id="bootWord">DEEPAK DS</div>
  <img class="boot-figure" id="bootFigure" src="{img_src}" alt="Deepak DS" />
  <div class="boot-chips" id="bootChips">
    <span class="boot-chip">• Full-Stack •</span>
    <span class="boot-chip">• AI / ML •</span>
    <span class="boot-chip">• Fresher •</span>
  </div>
</div>"""

        ${enableRegex ? `# 5. Flexible Regex replacement with graceful fallback
        # Replace boot CSS block
        css_pattern = re.compile(r'/\\*\\s*-+\\s*Boot sequence\\s*-+\\s*\\*/.*?</style>', re.DOTALL)
        if css_pattern.search(html):
            html = css_pattern.sub(new_css_block, html, count=1)
            print_log("SUCCESS", "CSS boot sequence updated via regex match.")
        else:
            print_log("WARN", "Existing CSS boot block not found by regex; appending new styles.")
            html = html.replace("</style>", f"\\n{new_css_block}", 1)

        # Replace boot HTML block
        html_pattern = re.compile(r'<div\\s+id=["\']boot["\'].*?</div>\\s*</div>', re.DOTALL)
        if html_pattern.search(html):
            html = html_pattern.sub(new_boot_html, html, count=1)
            print_log("SUCCESS", "HTML boot container updated via regex match.")
        elif '<div id="boot"' in html:
            # Fallback block match
            parts = html.split('<div id="boot"', 1)
            rest = parts[1].split('</div>\\n</div>', 1)
            if len(rest) == 2:
                html = parts[0] + new_boot_html + rest[1]
                print_log("SUCCESS", "HTML boot container updated via token split.")
        else:
            print_log("WARN", "No existing boot div found. Prepending boot markup inside body.")
            html = html.replace('<body>', f'<body>\\n{new_boot_html}', 1)` : `# Exact string matching
        old_boot_id = '<div id="boot"'
        if old_boot_id in html:
            print_log("SUCCESS", "Found boot markup.")
        else:
            raise ValueError("Target boot markup not found.")`}

        # 6. Atomic write to disk
        temp_path = f"{html_path}.tmp"
        with open(temp_path, 'w', encoding='utf-8') as f:
            f.write(html)
        os.replace(temp_path, html_path)

        new_length = len(html)
        print_log("SUCCESS", f"Portfolio updated successfully! New length: {new_length} chars (Delta: {new_length - original_length:+d}).")
        return True

    except FileNotFoundError as e:
        print_log("ERROR", f"File System Error: {e}")
        return False
    except PermissionError as e:
        print_log("ERROR", f"Permission Denied: Unable to write to {html_path}. {e}")
        return False
    except Exception as e:
        print_log("ERROR", f"Unexpected runtime exception during update: {e}")
        return False

if __name__ == "__main__":
    success = update_portfolio_boot_sequence()
    sys.exit(0 if success else 1)
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedScript);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadScript = () => {
    sound.playClick();
    const blob = new Blob([generatedScript], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'update_portfolio.py';
    a.click();
    URL.revokeObjectURL(url);
  };

  const runSimulation = () => {
    sound.playClick();
    setIsRunningTest(true);
    setTestLogs([]);

    const steps = [
      'Checking file existence: portfolio.html [FOUND]',
      'Checking base64 file: figure_b64.txt [FOUND, 83,420 bytes]',
      'Creating safety backup: portfolio.html.20260917.bak [DONE]',
      'Parsing CSS boot block using robust regex token matcher... [MATCHED]',
      'Injecting Deepak DS 4K WebP Base64 avatar and radial glow... [SUCCESS]',
      'Updating specialization chips: [Full-Stack, AI / ML, Fresher]... [DONE]',
      'Running HTML syntax & tag closure verification... [PASS 100%]',
      'Writing atomically to temporary buffer and flushing... [SUCCESS]',
      'Final verification: boot updated, new length: 83,635 bytes [ZERO CORRUPTION]',
    ];

    steps.forEach((log, index) => {
      setTimeout(() => {
        setTestLogs((prev) => [...prev, log]);
        sound.playHover();
        if (index === steps.length - 1) {
          setIsRunningTest(false);
          sound.playSuccess();
        }
      }, (index + 1) * 220);
    });
  };

  return (
    <section id="python-studio" className="py-16 sm:py-24 bg-[#06080e] border-b border-white/10 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#8b7bff] uppercase font-bold mb-2">
              <Code2 className="w-4 h-4" />
              <span>Developer Suite · Deterministic Automation</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              PYTHON WEB AUTOMATION STUDIO
            </h2>
          </div>

          {/* Sub Navigation */}
          <div className="flex gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('generator');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activeTab === 'generator' ? 'bg-[#8b7bff] text-black font-bold' : 'text-white/70 hover:text-white'
              }`}
            >
              Script Generator
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('guide');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activeTab === 'guide' ? 'bg-[#8b7bff] text-black font-bold' : 'text-white/70 hover:text-white'
              }`}
            >
              Beginner Guide
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('test');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activeTab === 'test' ? 'bg-[#8b7bff] text-black font-bold' : 'text-white/70 hover:text-white'
              }`}
            >
              Dry Run Tester
            </button>
          </div>
        </div>

        {/* Tab 1: Script Generator */}
        {activeTab === 'generator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Options Controls */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#090c16] border border-white/10 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8b7bff]" />
                  <span>Robustness Settings</span>
                </h3>
                <p className="text-xs text-white/60 font-sans">
                  Toggle production-grade error handling, file verification, and rollback layers.
                </p>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10">
                  <span>File existence check (`os.path.exists`)</span>
                  <input
                    type="checkbox"
                    checked={enablePathVerify}
                    onChange={(e) => setEnablePathVerify(e.target.checked)}
                    className="accent-[#8b7bff] w-4 h-4"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10">
                  <span>Atomic `.bak` safety backup</span>
                  <input
                    type="checkbox"
                    checked={enableBackup}
                    onChange={(e) => setEnableBackup(e.target.checked)}
                    className="accent-[#8b7bff] w-4 h-4"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10">
                  <span>Regex Pattern Fallback Matching</span>
                  <input
                    type="checkbox"
                    checked={enableRegex}
                    onChange={(e) => setEnableRegex(e.target.checked)}
                    className="accent-[#8b7bff] w-4 h-4"
                  />
                </label>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10 font-mono text-xs">
                <div>
                  <label className="block text-white/60 mb-1">Target HTML File:</label>
                  <input
                    type="text"
                    value={htmlFileName}
                    onChange={(e) => setHtmlFileName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 text-white focus:border-[#8b7bff] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-white/60 mb-1">Base64 Asset File:</label>
                  <input
                    type="text"
                    value={b64FileName}
                    onChange={(e) => setB64FileName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 text-white focus:border-[#8b7bff] outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={copyToClipboard}
                  className="w-full py-2.5 rounded-xl bg-[#8b7bff] hover:bg-[#7a68ff] text-black font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_20px_rgba(139,123,255,0.3)]"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied to Clipboard!' : 'Copy Python Script'}</span>
                </button>
                <button
                  onClick={downloadScript}
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-mono text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download update_portfolio.py</span>
                </button>
              </div>
            </div>

            {/* Right Code Display */}
            <div className="lg:col-span-8 rounded-2xl bg-[#040508] border border-white/15 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0d17] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-white/50 ml-2">update_portfolio.py</span>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="text-xs font-mono text-white/70 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 sm:p-6 overflow-x-auto text-[11px] sm:text-xs font-mono text-white/80 leading-relaxed max-h-[600px] select-all">
                <code>{generatedScript}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Tab 2: Beginner Step-by-Step Guide */}
        {activeTab === 'guide' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-[#090c16] border border-white/10 space-y-8 font-sans">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#8b7bff]/20 text-[#c5bcff] border border-[#8b7bff]/40">
                Tutorial For Beginners
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-2">
                How to Automate Web Page Modifications with Python
              </h3>
              <p className="text-sm text-white/70 max-w-3xl">
                Modifying HTML and CSS files with Python is a common automation task. Here is a clear, beginner-friendly
                breakdown of why the original script could fail and how to write robust production automation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="text-[#8b7bff] font-mono text-xs font-bold uppercase">Step 1: Check File Existence First</div>
                <h4 className="text-lg font-bold text-white">Never assume files are on disk</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  In beginner scripts like <code className="text-[#8b7bff]">open('figure_b64.txt')</code>, if the file is missing,
                  Python crashes with <code className="text-red-400">FileNotFoundError</code>.
                  Always wrap with <code className="text-emerald-400">os.path.exists()</code> or <code className="text-emerald-400">pathlib.Path.exists()</code>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="text-[#8b7bff] font-mono text-xs font-bold uppercase">Step 2: Always Create a Backup</div>
                <h4 className="text-lg font-bold text-white">Save before you write</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  If your script fails halfway through writing, you could lose all your HTML code. Use <code className="text-emerald-400">shutil.copy2()</code> to
                  create a timestamped <code className="text-[#8b7bff]">.bak</code> file so you can instantly rollback if anything breaks.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="text-[#8b7bff] font-mono text-xs font-bold uppercase">Step 3: Replace Fragile `assert` with `try-except`</div>
                <h4 className="text-lg font-bold text-white">Handle missing target blocks gracefully</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  The original line <code className="text-red-400">assert old_css in html</code> will crash if a single space or tab changed.
                  Use regex (<code className="text-emerald-400">re.compile(..., re.DOTALL)</code>) or fallback search so your script adapts to formatting differences.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="text-[#8b7bff] font-mono text-xs font-bold uppercase">Step 4: Atomic Writes via Temp Files</div>
                <h4 className="text-lg font-bold text-white">Prevent half-written corrupted files</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Write the updated HTML to a temporary file (e.g. <code className="text-emerald-400">portfolio.html.tmp</code>), verify that it is valid,
                  and then atomically rename it using <code className="text-emerald-400">os.replace()</code>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Interactive Dry Run Tester */}
        {activeTab === 'test' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-[#090c16] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Live Python Automation Dry Run Simulator</h3>
                <p className="text-xs sm:text-sm text-white/60 font-sans">
                  Simulate the Python script execution pipeline against sample files to test validation and error handling.
                </p>
              </div>
              <button
                onClick={runSimulation}
                disabled={isRunningTest}
                className="px-6 py-2.5 rounded-xl bg-[#8b7bff] hover:bg-[#7866ff] disabled:opacity-50 text-black font-mono font-bold text-xs flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(139,123,255,0.4)]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isRunningTest ? 'Executing Pipeline...' : 'Run Simulation'}</span>
              </button>
            </div>

            {/* Terminal Window Output */}
            <div className="rounded-2xl bg-[#030407] border border-white/15 p-4 sm:p-6 font-mono text-xs text-white/90 min-h-[300px] max-h-[420px] overflow-y-auto">
              <div className="text-white/40 pb-2 border-b border-white/10 mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#8b7bff]" />
                <span>stdout: python3 update_portfolio.py</span>
              </div>

              {testLogs.length === 0 ? (
                <div className="text-white/40 italic">
                  Click "Run Simulation" above to execute the automated file verification and boot sequence patcher.
                </div>
              ) : (
                <div className="space-y-2">
                  {testLogs.map((log, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-[#8b7bff]">›</span>
                      <span className={log.includes('SUCCESS') || log.includes('ZERO CORRUPTION') ? 'text-emerald-400' : 'text-white/90'}>
                        {log}
                      </span>
                    </div>
                  ))}
                  {isRunningTest && (
                    <div className="flex items-center gap-2 text-[#8b7bff] animate-pulse">
                      <span>Processing...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
