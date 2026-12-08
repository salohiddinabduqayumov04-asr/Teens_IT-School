import type { Course } from '../../data/site'

export function CourseArt({ variant }: { variant: Course['accent'] }) {
  return (
    <div className={`course-art course-art--${variant}`} aria-hidden="true">
      <span className="course-art-grid" />
      {variant === 'cyan' ? <RoboticsArt /> : null}
      {variant === 'blue' ? <AiArt /> : null}
      {variant === 'teal' ? <CodeArt /> : null}
    </div>
  )
}

function RoboticsArt() {
  return (
    <svg className="course-art-svg" viewBox="0 0 420 260" fill="none">
      <defs>
        <linearGradient id="robo-metal" x1="100" y1="100" x2="250" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2F8FF" />
          <stop offset="0.55" stopColor="#C3D5E8" />
          <stop offset="1" stopColor="#8DA6C2" />
        </linearGradient>
        <linearGradient id="robo-cyan" x1="300" y1="50" x2="330" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9BF6FF" />
          <stop offset="1" stopColor="#13C5EE" />
        </linearGradient>
        <radialGradient id="robo-glow" cx="0" cy="0" r="1" gradientTransform="translate(240 120) rotate(90) scale(140)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#13C5EE" stopOpacity="0.22" />
          <stop offset="1" stopColor="#13C5EE" stopOpacity="0" />
        </radialGradient>
        <filter id="robo-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="robo-glow-filter" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="238" cy="120" r="140" fill="url(#robo-glow)" />
      <g opacity="0.35" stroke="#13C5EE" strokeWidth="1">
        <path d="M28 78h44l14 14h34" />
        <path d="M354 46h24l12 12v38" />
        <path d="M26 190h30l16-16" />
        <circle cx="28" cy="78" r="2.6" fill="#13C5EE" stroke="none" />
        <circle cx="414" cy="96" r="2.6" fill="#13C5EE" stroke="none" />
        <circle cx="72" cy="174" r="2.6" fill="#13C5EE" stroke="none" />
      </g>

      <ellipse cx="186" cy="226" rx="132" ry="16" fill="#07101F" opacity="0.28" />
      <path d="M60 226h252" stroke="#3E587D" strokeWidth="1" opacity="0.35" />

      {/* Base */}
      <path d="M78 218h118l12-24H66l12 24Z" fill="#13233F" stroke="#345071" />
      <rect x="76" y="191" width="122" height="12" rx="6" fill="#1B3152" />
      <rect x="92" y="180" width="90" height="12" rx="6" fill="url(#robo-metal)" />
      <circle cx="94" cy="222" r="10" fill="#0A1528" stroke="#13C5EE" strokeOpacity="0.4" />
      <circle cx="180" cy="222" r="10" fill="#0A1528" stroke="#13C5EE" strokeOpacity="0.4" />
      <circle cx="94" cy="222" r="3" fill="#13C5EE" opacity="0.5" />
      <circle cx="180" cy="222" r="3" fill="#13C5EE" opacity="0.5" />

      {/* Arm */}
      <path d="M128 188 150 128" stroke="#8DA6C2" strokeWidth="30" strokeLinecap="round" />
      <path d="M128 188 150 128" stroke="url(#robo-metal)" strokeWidth="20" strokeLinecap="round" />
      <circle cx="150" cy="128" r="21" fill="#13233F" stroke="#13C5EE" strokeWidth="2" />
      <circle cx="150" cy="128" r="7" fill="#13C5EE" filter="url(#robo-glow-filter)" />

      <path d="M150 128 231 95" stroke="#8DA6C2" strokeWidth="26" strokeLinecap="round" />
      <path d="M150 128 231 95" stroke="url(#robo-metal)" strokeWidth="17" strokeLinecap="round" />
      <circle cx="231" cy="95" r="18" fill="#13233F" stroke="#13C5EE" strokeWidth="2" />
      <circle cx="231" cy="95" r="6" fill="#13C5EE" filter="url(#robo-glow-filter)" />
      <path d="M231 95 255 84" stroke="url(#robo-metal)" strokeWidth="13" strokeLinecap="round" />
      <path d="M253 84 272 70M253 84l21 10" stroke="url(#robo-metal)" strokeWidth="8" strokeLinecap="round" />
      <path d="M271 71l4-5M273 92l5 3" stroke="#13C5EE" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

      {/* Cube */}
      <g transform="rotate(8 302 76)">
        <path d="M302 40 334 56 302 72 270 56Z" fill="url(#robo-cyan)" />
        <path d="M270 56v26l32 16V72Z" fill="#0F9ABF" />
        <path d="M334 56v26l-32 16V72Z" fill="#62E3FA" />
        <path d="M302 48 318 56 302 64 286 56Z" fill="white" fillOpacity="0.32" />
        <path d="M296 63 288 68M306 69l6 3" stroke="white" strokeWidth="1.4" opacity="0.5" />
      </g>
      <circle cx="289" cy="55" r="4" fill="#8DF3FF" filter="url(#robo-glow-filter)" />

      {/* Gear */}
      <g transform="translate(332 190)" opacity="0.88">
        <circle r="38" fill="#0D1B33" stroke="#13C5EE" strokeWidth="1.4" strokeDasharray="10 8" />
        <circle r="27" fill="none" stroke="#345071" strokeWidth="10" />
        <circle r="9" fill="#13C5EE" fillOpacity="0.2" stroke="#13C5EE" />
        {[0, 60, 120, 180, 240, 300].map((rotation) => (
          <path key={rotation} d="M0-27V-15" stroke="#8DA6C2" strokeWidth="4" transform={`rotate(${rotation})`} opacity="0.55" />
        ))}
        {[0, 60, 120, 180, 240, 300].map((rotation) => (
          <path key={`outer-${rotation}`} d="M0-38v-6" stroke="#13C5EE" strokeWidth="3" strokeLinecap="round" transform={`rotate(${rotation})`} opacity="0.6" />
        ))}
      </g>

      <g opacity="0.65">
        <circle cx="52" cy="132" r="3" fill="#13C5EE" />
        <circle cx="382" cy="132" r="2.4" fill="#4F8CFF" />
        <path d="M390 226h-18M366 118h12M28 110l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" stroke="#13C5EE" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>
      <circle cx="395" cy="120" r="20" fill="#13C5EE" opacity="0.16" filter="url(#robo-blur)" />
    </svg>
  )
}

function AiArt() {
  return (
    <svg className="course-art-svg" viewBox="0 0 420 260" fill="none">
      <defs>
        <radialGradient id="ai-orb" cx="0" cy="0" r="1" gradientTransform="translate(190 110) rotate(55) scale(100)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#72E9FF" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#2F7BFF" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0A1730" stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id="ai-brain" x1="160" y1="90" x2="260" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8FDFF" />
          <stop offset="1" stopColor="#67E8FF" />
        </linearGradient>
        <radialGradient id="ai-halo" cx="0" cy="0" r="1" gradientTransform="translate(208 132) rotate(90) scale(150 170)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2F7BFF" stopOpacity="0.3" />
          <stop offset="1" stopColor="#2F7BFF" stopOpacity="0" />
        </radialGradient>
        <filter id="ai-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="ai-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <circle cx="208" cy="132" r="168" fill="url(#ai-halo)" />
      <g opacity="0.5" stroke="#6FC8FF" strokeWidth="1">
        <ellipse cx="208" cy="132" rx="138" ry="86" transform="rotate(-18 208 132)" strokeDasharray="3 9" />
        <ellipse cx="208" cy="132" rx="104" ry="128" transform="rotate(32 208 132)" strokeDasharray="2 10" />
        <path d="M36 83h28l16 16M372 202h-26l-14-12M345 48v24l-16 14" />
      </g>

      {/* Connection lines */}
      <g stroke="#4FD6F5" strokeWidth="1.2" opacity="0.6">
        <path d="M104 82 169 119" strokeDasharray="4 5" />
        <path d="M330 78 261 114" strokeDasharray="4 5" />
        <path d="M92 190 165 157" strokeDasharray="4 5" />
        <path d="M336 184 266 157" strokeDasharray="4 5" />
        <path d="M208 28v40" strokeDasharray="4 5" />
        <path d="M208 196v40" strokeDasharray="4 5" />
      </g>

      {/* Outer nodes */}
      <g>
        <circle cx="96" cy="76" r="9" fill="#0E203D" stroke="#13C5EE" strokeWidth="1.5" />
        <circle cx="96" cy="76" r="3" fill="#8DF3FF" filter="url(#ai-glow)" />
        <circle cx="338" cy="72" r="12" fill="#0E203D" stroke="#4F8CFF" strokeWidth="1.5" />
        <circle cx="338" cy="72" r="4" fill="#8CB7FF" filter="url(#ai-glow)" />
        <circle cx="86" cy="196" r="11" fill="#0E203D" stroke="#4F8CFF" strokeWidth="1.5" />
        <circle cx="86" cy="196" r="4" fill="#74A8FF" filter="url(#ai-glow)" />
        <circle cx="342" cy="188" r="8" fill="#0E203D" stroke="#13C5EE" strokeWidth="1.5" />
        <circle cx="342" cy="188" r="3" fill="#8DF3FF" filter="url(#ai-glow)" />
        <circle cx="208" cy="22" r="6" fill="#13C5EE" opacity="0.8" filter="url(#ai-glow)" />
        <circle cx="208" cy="244" r="5" fill="#4F8CFF" opacity="0.8" filter="url(#ai-glow)" />
      </g>

      {/* Orb */}
      <circle cx="208" cy="132" r="76" fill="#071327" stroke="#4F8CFF" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="208" cy="132" r="68" fill="url(#ai-orb)" />
      <ellipse cx="184" cy="102" rx="30" ry="17" fill="white" opacity="0.1" transform="rotate(-28 184 102)" />
      <circle cx="208" cy="132" r="76" stroke="#13C5EE" strokeOpacity="0.22" strokeDasharray="2 8" />

      {/* Brain */}
      <g stroke="url(#ai-brain)" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M208 91c-9-12-29-15-40-3-13-1-23 11-20 23-12 7-15 23-4 32-2 14 11 25 25 21 6 13 23 16 34 5 5 4 9 6 15 6" />
        <path d="M208 91c9-12 29-15 40-3 13-1 23 11 20 23 12 7 15 23 4 32 2 14-11 25-25 21-6 13-23 16-34 5-5 4-9 6-15 6" />
        <path d="M208 91v84" opacity="0.7" />
        <path d="M188 112c-8 1-13 8-11 15M184 142c-7 3-9 11-4 16M226 112c8 1 13 8 11 15M230 142c7 3 9 11 4 16" opacity="0.65" />
        <path d="M196 123c-5 5-5 12 0 17M220 123c5 5 5 12 0 17" opacity="0.45" />
      </g>
      <g fill="#E7FCFF">
        <circle cx="173" cy="119" r="2.4" />
        <circle cx="244" cy="119" r="2.4" />
        <circle cx="238" cy="155" r="2.2" />
        <circle cx="181" cy="149" r="2" />
      </g>
      <circle cx="208" cy="132" r="102" fill="#13C5EE" opacity="0.13" filter="url(#ai-soft)" />

      <g opacity="0.7">
        <path d="M348 126h18M357 117v18" stroke="#13C5EE" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M62 124l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#4F8CFF" />
        <circle cx="382" cy="150" r="3" fill="#13C5EE" />
        <circle cx="46" cy="142" r="2.4" fill="#8DF3FF" />
      </g>
    </svg>
  )
}

function CodeArt() {
  return (
    <svg className="course-art-svg" viewBox="0 0 420 260" fill="none">
      <defs>
        <linearGradient id="code-window" x1="120" y1="46" x2="300" y2="230" gradientUnits="userSpaceOnUse">
          <stop stopColor="#16294A" />
          <stop offset="1" stopColor="#0A162B" />
        </linearGradient>
        <linearGradient id="code-bar" x1="230" y1="60" x2="380" y2="180" gradientUnits="userSpaceOnUse">
          <stop stopColor="#13C5EE" />
          <stop offset="1" stopColor="#2F7BFF" />
        </linearGradient>
        <radialGradient id="code-glow" cx="0" cy="0" r="1" gradientTransform="translate(210 140) rotate(90) scale(160)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2F7BFF" stopOpacity="0.24" />
          <stop offset="1" stopColor="#2F7BFF" stopOpacity="0" />
        </radialGradient>
        <filter id="code-glow-filter" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="210" cy="140" r="160" fill="url(#code-glow)" />
      <g opacity="0.4" stroke="#13C5EE" strokeWidth="1">
        <path d="M30 62h34l14 14h26" />
        <path d="M360 218h26l12-12v-22" />
        <path d="M44 208h30l10 10" />
        <circle cx="30" cy="62" r="2.4" fill="#13C5EE" stroke="none" />
        <circle cx="398" cy="184" r="2.4" fill="#13C5EE" stroke="none" />
      </g>

      <g transform="rotate(-5 210 140)">
        <rect x="58" y="50" width="300" height="178" rx="18" fill="url(#code-window)" stroke="#314B73" />
        <path d="M58 68c0-10 8-18 18-18h264c10 0 18 8 18 18v22H58V68Z" fill="#1A3055" />
        <path d="M76 68h288" stroke="#3A567F" opacity="0.7" />
        <circle cx="80" cy="70" r="4.5" fill="#13C5EE" />
        <circle cx="95" cy="70" r="4.5" fill="#4F8CFF" opacity="0.8" />
        <circle cx="110" cy="70" r="4.5" fill="#8CA5C4" opacity="0.5" />

        <rect x="76" y="103" width="5" height="104" rx="2.5" fill="#2A4266" />
        <circle cx="78.5" cy="114" r="2.6" fill="#13C5EE" />
        <circle cx="78.5" cy="126" r="2.6" fill="#8CA5C4" opacity="0.45" />
        <circle cx="78.5" cy="138" r="2.6" fill="#8CA5C4" opacity="0.45" />

        <rect x="105" y="104" width="66" height="7" rx="3.5" fill="#13C5EE" opacity="0.9" />
        <rect x="180" y="104" width="52" height="7" rx="3.5" fill="#8CA5C4" opacity="0.4" />
        <rect x="118" y="124" width="112" height="7" rx="3.5" fill="#4F8CFF" opacity="0.8" />
        <rect x="118" y="144" width="58" height="7" rx="3.5" fill="#8CA5C4" opacity="0.4" />
        <rect x="184" y="144" width="74" height="7" rx="3.5" fill="#13C5EE" opacity="0.55" />
        <rect x="130" y="164" width="140" height="7" rx="3.5" fill="#8CA5C4" opacity="0.32" />
        <rect x="130" y="184" width="86" height="7" rx="3.5" fill="#8CA5C4" opacity="0.32" />
        <rect x="224" y="184" width="30" height="7" rx="3.5" fill="#4F8CFF" opacity="0.7" />
        <rect x="270" y="184" width="10" height="7" rx="3.5" fill="#13C5EE" className="code-cursor" />
        <rect x="274" y="99" width="42" height="7" rx="3.5" fill="#13C5EE" opacity="0.25" />
        <rect x="292" y="114" width="24" height="7" rx="3.5" fill="#4F8CFF" opacity="0.28" />
      </g>

      <g transform="rotate(7 348 160)">
        <rect x="314" y="126" width="70" height="70" rx="18" fill="#142744" stroke="#13C5EE" strokeOpacity="0.4" />
        <rect x="314" y="126" width="70" height="70" rx="18" fill="white" fillOpacity="0.03" />
        <path d="M337 152l-10 12 10 12M361 152l10 12-10 12M352 147l-8 34" stroke="url(#code-bar)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g opacity="0.75">
        <circle cx="324" cy="64" r="16" stroke="#13C5EE" strokeWidth="1.2" strokeDasharray="3 5" />
        <circle cx="324" cy="64" r="4" fill="#13C5EE" filter="url(#code-glow-filter)" />
        <path d="M56 198l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#13C5EE" />
        <path d="M348 228h16M356 220v16" stroke="#4F8CFF" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="54" cy="116" r="3" fill="#4F8CFF" opacity="0.7" />
      </g>
      <circle cx="145" cy="228" r="4" fill="#13C5EE" opacity="0.35" filter="url(#code-glow-filter)" />
      <ellipse cx="210" cy="238" rx="150" ry="12" fill="#07101F" opacity="0.25" />
    </svg>
  )
}
