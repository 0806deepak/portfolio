// Default stylized portrait silhouette for Deepak DS
// High resolution SVG vector silhouette with purple/neon rim light matching the reference aesthetic

export const DEFAULT_DEEPAK_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="neonGlow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#8b7bff" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="#6355d8" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#050608" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bodyShade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#181a24"/>
      <stop offset="50%" stop-color="#0c0d14"/>
      <stop offset="100%" stop-color="#050608"/>
    </linearGradient>
    <linearGradient id="rimLight" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#8b7bff" stop-opacity="0.8"/>
      <stop offset="15%" stop-color="#8b7bff" stop-opacity="0.2"/>
      <stop offset="85%" stop-color="#ff7b90" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#ff7b90" stop-opacity="0.85"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background Aura -->
  <circle cx="400" cy="450" r="380" fill="url(#neonGlow)"/>

  <!-- Torso & Shoulders -->
  <path d="M 160 980 C 180 760, 240 640, 310 590 L 490 590 C 560 640, 620 760, 640 980 Z" fill="url(#bodyShade)" stroke="url(#rimLight)" stroke-width="4"/>

  <!-- Collared Shirt Details -->
  <polygon points="340,620 400,740 375,600" fill="#222638"/>
  <polygon points="460,620 400,740 425,600" fill="#2a2e44"/>
  <path d="M 370 700 L 430 700 L 415 880 L 385 880 Z" fill="#8b7bff" opacity="0.35"/>
  <rect x="375" y="850" width="50" height="75" rx="4" fill="#30344d" stroke="#8b7bff" stroke-width="2"/>
  <rect x="385" y="865" width="30" height="30" rx="2" fill="#8b7bff" opacity="0.7"/>

  <!-- Neck -->
  <rect x="360" y="470" width="80" height="130" rx="10" fill="#1e202f" stroke="url(#rimLight)" stroke-width="2"/>

  <!-- Head & Jawline -->
  <path d="M 320 350 C 320 230, 480 230, 480 350 C 480 440, 450 490, 400 495 C 350 490, 320 440, 320 350 Z" fill="#1e202e" stroke="url(#rimLight)" stroke-width="3"/>

  <!-- Groomed Beard & Mustache -->
  <path d="M 335 380 C 345 470, 370 488, 400 488 C 430 488, 455 470, 465 380 C 445 420, 425 435, 400 435 C 375 435, 355 420, 335 380 Z" fill="#0d0e14" filter="url(#glow)"/>
  <path d="M 370 395 Q 400 380 430 395 Q 400 410 370 395 Z" fill="#0d0e14"/>

  <!-- Eyes & Eyebrows (Focused, friendly expression) -->
  <path d="M 350 330 Q 370 324 385 328" stroke="#8b7bff" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M 415 328 Q 430 324 450 330" stroke="#ff7b90" stroke-width="4" stroke-linecap="round" fill="none"/>
  <circle cx="368" cy="342" r="5" fill="#f0f3fa"/>
  <circle cx="432" cy="342" r="5" fill="#f0f3fa"/>

  <!-- Smile / Expression -->
  <path d="M 382 418 Q 400 430 418 418" stroke="#f0f3fa" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>

  <!-- Styled Hair (Volume on top, tapered sides) -->
  <path d="M 315 340 C 310 240, 350 180, 410 180 C 465 180, 490 230, 485 340 C 465 290, 435 270, 400 270 C 360 270, 335 290, 315 340 Z" fill="#090a10" stroke="url(#rimLight)" stroke-width="3"/>
  <path d="M 360 185 Q 410 150 440 180 Q 420 220 360 185 Z" fill="#13141f"/>

  <!-- Cybernetic Highlights / Tech Nodes -->
  <circle cx="280" cy="670" r="4" fill="#8b7bff" filter="url(#glow)"/>
  <line x1="280" y1="670" x2="330" y2="720" stroke="#8b7bff" stroke-width="1.5" stroke-dasharray="3,3"/>
  <circle cx="520" cy="670" r="4" fill="#ff7b90" filter="url(#glow)"/>
  <line x1="520" y1="670" x2="470" y2="720" stroke="#ff7b90" stroke-width="1.5" stroke-dasharray="3,3"/>
</svg>
`)}`;
