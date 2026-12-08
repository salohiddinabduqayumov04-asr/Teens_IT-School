import { Bot, BrainCircuit, Code2, Sparkles } from 'lucide-react'

export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orb hero-orb--cyan" />
      <div className="hero-orb hero-orb--blue" />

      <div className="hero-stage">
        <div className="hero-stage-grid" />
        <div className="hero-ring hero-ring--outer" />
        <div className="hero-ring hero-ring--middle" />
        <div className="hero-ring hero-ring--inner" />
        <span className="hero-spark hero-spark--one" />
        <span className="hero-spark hero-spark--two" />
        <span className="hero-spark hero-spark--three" />

        <svg
          className="hero-robot"
          viewBox="0 0 560 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hero-shell" x1="190" y1="140" x2="390" y2="490" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.5" stopColor="#E8F1FA" />
              <stop offset="1" stopColor="#B7CCE2" />
            </linearGradient>
            <linearGradient id="hero-shell-deep" x1="240" y1="330" x2="330" y2="470" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EAF3FC" />
              <stop offset="1" stopColor="#9FB6CF" />
            </linearGradient>
            <linearGradient id="hero-visor" x1="230" y1="178" x2="330" y2="292" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0A1427" />
              <stop offset="0.55" stopColor="#101E38" />
              <stop offset="1" stopColor="#1A2E51" />
            </linearGradient>
            <linearGradient id="hero-cyan" x1="230" y1="205" x2="330" y2="265" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9BF6FF" />
              <stop offset="0.45" stopColor="#3BDFFF" />
              <stop offset="1" stopColor="#13C5EE" />
            </linearGradient>
            <linearGradient id="hero-blue" x1="330" y1="300" x2="430" y2="400" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F8CFF" />
              <stop offset="1" stopColor="#13C5EE" />
            </linearGradient>
            <radialGradient id="hero-aura" cx="0" cy="0" r="1" gradientTransform="translate(280 280) rotate(90) scale(230)" gradientUnits="userSpaceOnUse">
              <stop stopColor="#13C5EE" stopOpacity="0.3" />
              <stop offset="0.6" stopColor="#13C5EE" stopOpacity="0.07" />
              <stop offset="1" stopColor="#13C5EE" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hero-floor" cx="0" cy="0" r="1" gradientTransform="translate(280 492) rotate(90) scale(42 180)" gradientUnits="userSpaceOnUse">
              <stop stopColor="#13C5EE" stopOpacity="0.35" />
              <stop offset="1" stopColor="#13C5EE" stopOpacity="0" />
            </radialGradient>
            <filter id="hero-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="hero-soft-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <clipPath id="hero-visor-clip">
              <rect x="198" y="182" width="164" height="96" rx="34" />
            </clipPath>
          </defs>

          <circle cx="280" cy="286" r="228" fill="url(#hero-aura)" />
          <ellipse cx="280" cy="492" rx="172" ry="26" fill="url(#hero-floor)" />

          {/* Floating geometry */}
          <g opacity="0.85">
            <path d="M116 178l18-10 18 10v20l-18 10-18-10v-20Z" fill="url(#hero-blue)" opacity="0.18" />
            <path d="M122 181l12-7 12 7v14l-12 7-12-7v-14Z" fill="none" stroke="#4F8CFF" strokeWidth="1.5" opacity="0.8" />
            <circle cx="452" cy="196" r="26" stroke="#13C5EE" strokeWidth="1.4" strokeDasharray="3 7" opacity="0.65" />
            <circle cx="452" cy="196" r="6" fill="#13C5EE" opacity="0.9" filter="url(#hero-glow)" />
            <path d="M434 372l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#13C5EE" opacity="0.55" />
            <path d="M138 344l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#4F8CFF" opacity="0.6" />
            <circle cx="118" cy="288" r="4" fill="#13C5EE" opacity="0.5" />
            <circle cx="438" cy="286" r="3" fill="#8DF3FF" opacity="0.6" />
            <path d="M400 118h22M411 107v22" stroke="#13C5EE" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
          </g>

          {/* Left arm */}
          <path d="M198 392 176 452" stroke="url(#hero-shell)" strokeWidth="40" strokeLinecap="round" />
          <circle cx="174" cy="462" r="23" fill="url(#hero-shell)" />
          <circle cx="174" cy="462" r="9" fill="#B7CCE2" opacity="0.55" />
          <circle cx="198" cy="392" r="25" fill="url(#hero-shell-deep)" stroke="white" strokeOpacity="0.5" />

          {/* Right arm raised */}
          <path d="M364 390 408 334" stroke="url(#hero-shell)" strokeWidth="39" strokeLinecap="round" />
          <circle cx="363" cy="392" r="25" fill="url(#hero-shell-deep)" stroke="white" strokeOpacity="0.5" />
          <circle cx="413" cy="324" r="22" fill="url(#hero-shell)" />
          <circle cx="408" cy="329" r="21" stroke="#13C5EE" strokeWidth="3.4" opacity="0.45" />
          <path d="M414 310l2-9M423 313l5-7M405 309l-3-8" stroke="#C6D9EA" strokeWidth="4" strokeLinecap="round" />

          {/* Neck */}
          <rect x="253" y="291" width="54" height="48" rx="16" fill="#AFC5DA" />
          <rect x="246" y="318" width="68" height="20" rx="10" fill="#C8DAEA" />

          {/* Torso */}
          <rect x="210" y="332" width="140" height="136" rx="48" fill="url(#hero-shell)" />
          <rect x="210" y="332" width="140" height="136" rx="48" stroke="white" strokeOpacity="0.5" />
          <path d="M247 336c-14 8-21 22-21 40" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
          <rect x="237" y="362" width="86" height="62" rx="20" fill="url(#hero-visor)" />
          <rect x="237" y="362" width="86" height="62" rx="20" stroke="#13C5EE" strokeOpacity="0.18" />
          <path d="M261 383l-8 9 8 9" stroke="url(#hero-cyan)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M299 383l8 9-8 9" stroke="url(#hero-cyan)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M285 378l-10 28" stroke="#13C5EE" strokeWidth="3.4" strokeLinecap="round" opacity="0.8" />
          <rect x="250" y="443" width="60" height="5" rx="2.5" fill="#B7CCE2" />
          <circle cx="245" cy="449" r="3.2" fill="#13C5EE" opacity="0.55" />
          <circle cx="280" cy="451" r="3.2" fill="#13C5EE" opacity="0.35" />
          <circle cx="315" cy="446" r="3.2" fill="#13C5EE" opacity="0.55" />

          {/* Head */}
          <rect x="173" y="152" width="214" height="164" rx="60" fill="url(#hero-shell)" />
          <rect x="173" y="152" width="214" height="164" rx="60" stroke="white" strokeOpacity="0.55" />
          <path d="M201 172c15-13 36-19 58-19" stroke="white" strokeWidth="7" strokeLinecap="round" opacity="0.8" />

          {/* Ears */}
          <rect x="157" y="212" width="19" height="50" rx="9.5" fill="url(#hero-cyan)" opacity="0.9" />
          <rect x="384" y="212" width="19" height="50" rx="9.5" fill="url(#hero-cyan)" opacity="0.9" />
          <rect x="162" y="229" width="9" height="16" rx="4.5" fill="#0D1B32" opacity="0.35" />
          <rect x="389" y="229" width="9" height="16" rx="4.5" fill="#0D1B32" opacity="0.35" />

          {/* Antenna */}
          <path d="M280 152v-26" stroke="#AFC5DA" strokeWidth="5" strokeLinecap="round" />
          <circle cx="280" cy="114" r="18" stroke="#13C5EE" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="280" cy="114" r="10" fill="url(#hero-cyan)" filter="url(#hero-glow)" />
          <circle cx="277" cy="111" r="3" fill="white" opacity="0.85" />

          {/* Visor */}
          <rect x="198" y="182" width="164" height="96" rx="34" fill="url(#hero-visor)" />
          <rect x="198" y="182" width="164" height="96" rx="34" stroke="#13C5EE" strokeOpacity="0.22" strokeWidth="1.5" />
          <g clipPath="url(#hero-visor-clip)">
            <path d="M202 276 254 176h30l-52 100Z" fill="white" opacity="0.035" />
            <path d="M234 276 286 176h8l-52 100Z" fill="white" opacity="0.025" />
          </g>
          <circle cx="244" cy="224" r="10" fill="#B9FAFF" filter="url(#hero-glow)" />
          <circle cx="244" cy="224" r="4" fill="white" />
          <circle cx="316" cy="224" r="10" fill="#B9FAFF" filter="url(#hero-glow)" />
          <circle cx="316" cy="224" r="4" fill="white" />
          <path d="M259 250c12 10 29 10 42 0" stroke="url(#hero-cyan)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="227" cy="245" r="3" fill="#13C5EE" opacity="0.35" />
          <circle cx="333" cy="245" r="3" fill="#13C5EE" opacity="0.35" />

          {/* Base / shadow details */}
          <ellipse cx="280" cy="483" rx="82" ry="10" fill="#07101F" opacity="0.18" />
          <path d="M244 466h72" stroke="#B7CCE2" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        </svg>

        <div className="hero-chip hero-chip--tl">
          <span className="hero-chip-icon">
            <Sparkles size={15} strokeWidth={2.2} />
          </span>
          <span>
            <strong>Amaliy ta’lim</strong>
            <small>Loyihalar asosida</small>
          </span>
        </div>

        <div className="hero-chip hero-chip--tr">
          <span className="hero-chip-icon">
            <Bot size={15} strokeWidth={2.2} />
          </span>
          <span>
            <strong>Robototexnika</strong>
            <small>Muhandislik</small>
          </span>
        </div>

        <div className="hero-chip hero-chip--bl">
          <span className="hero-chip-icon">
            <Code2 size={15} strokeWidth={2.2} />
          </span>
          <span>
            <strong>Dasturlash</strong>
            <small>Kod va loyiha</small>
          </span>
        </div>

        <div className="hero-chip hero-chip--br">
          <span className="hero-chip-icon">
            <BrainCircuit size={15} strokeWidth={2.2} />
          </span>
          <span>
            <strong>Sun’iy intellekt</strong>
            <small>AI imkoniyatlari</small>
          </span>
        </div>
      </div>
    </div>
  )
}
