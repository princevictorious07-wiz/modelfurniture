import type { IllustrationVariant } from '../data/catalog';

interface FurnitureIllustrationProps {
  variant: IllustrationVariant;
  title: string;
}

export function FurnitureIllustration({ variant, title }: FurnitureIllustrationProps) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3EFE8] via-[#EAE3D7] to-[#DFD5C5] p-6"
      role="img"
      aria-label={title}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.85) 0%, transparent 55%)',
        }}
      />

      {variant === 'desk' && (
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 h-4/5 w-4/5 drop-shadow-[0_14px_18px_rgba(26,24,22,0.12)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Floor shadow */}
          <ellipse cx="160" cy="184" rx="118" ry="12" fill="#1A1816" fillOpacity="0.08" />
          {/* L-Shape return */}
          <path d="M188 94L274 114V168L264 166V122L188 104V94Z" fill="#5B3420" />
          <path d="M188 86L282 108L274 114L188 94V86Z" fill="#8C4A27" />
          {/* Return cabinet */}
          <rect x="206" y="114" width="60" height="52" rx="2" fill="#6E3B21" />
          <line x1="206" y1="138" x2="266" y2="138" stroke="#472615" strokeWidth="1.5" />
          <rect x="228" y="124" width="16" height="3" rx="1.5" fill="#D5B895" />
          <rect x="228" y="150" width="16" height="3" rx="1.5" fill="#D5B895" />
          {/* Main desktop */}
          <path d="M40 86H216L222 95H34L40 86Z" fill="#7D4323" />
          <rect x="34" y="95" width="188" height="8" rx="1" fill="#5A2F18" />
          {/* Left pedestal drawers */}
          <rect x="44" y="103" width="52" height="68" fill="#6B391E" />
          <line x1="44" y1="126" x2="96" y2="126" stroke="#472615" strokeWidth="1.5" />
          <line x1="44" y1="148" x2="96" y2="148" stroke="#472615" strokeWidth="1.5" />
          <rect x="62" y="113" width="16" height="2.5" rx="1" fill="#D5B895" />
          <rect x="62" y="135" width="16" height="2.5" rx="1" fill="#D5B895" />
          <rect x="62" y="157" width="16" height="2.5" rx="1" fill="#D5B895" />
          {/* Right leg panel */}
          <rect x="192" y="103" width="10" height="68" fill="#5A2F18" />
          {/* Leather desk blotter & architectural lamp */}
          <rect x="108" y="87" width="68" height="6" rx="1" fill="#2A2420" />
          <path d="M62 86V60L78 52" stroke="#2D2824" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M72 48L88 56L75 60L72 48Z" fill="#C49A6C" />
        </svg>
      )}

      {variant === 'bookshelf' && (
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 h-4/5 w-4/5 drop-shadow-[0_14px_18px_rgba(26,24,22,0.12)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="160" cy="196" rx="82" ry="9" fill="#1A1816" fillOpacity="0.08" />
          {/* Outer dark steel frame */}
          <rect x="94" y="24" width="5" height="168" fill="#2A2623" />
          <rect x="221" y="24" width="5" height="168" fill="#2A2623" />
          {/* 5 walnut tiers */}
          {[32, 66, 100, 134, 168].map((y) => (
            <g key={y}>
              <rect x="97" y={y} width="126" height="6" rx="1" fill="#6F3D22" />
              <rect x="97" y={y + 4} width="126" height="2" fill="#4B2815" />
            </g>
          ))}
          {/* Styled books & ceramic vessel */}
          <rect x="112" y="42" width="9" height="24" rx="1" fill="#3E3A36" />
          <rect x="123" y="46" width="8" height="20" rx="1" fill="#8C4A27" />
          <rect x="133" y="44" width="7" height="22" rx="1" fill="#B89B7A" />
          <path d="M188 66C188 55 196 50 198 50C200 50 208 55 208 66H188Z" fill="#FAF7F2" stroke="#CFC5B4" strokeWidth="1.5" />
          <rect x="165" y="76" width="38" height="24" rx="2" fill="#C9B8A3" />
          <rect x="114" y="110" width="34" height="24" rx="2" fill="#3F3934" />
          <rect x="176" y="114" width="10" height="20" rx="1" fill="#8C4A27" />
          <rect x="188" y="111" width="9" height="23" rx="1" fill="#595048" />
          <rect x="199" y="116" width="8" height="18" rx="1" fill="#D2C4B0" />
          <rect x="114" y="144" width="44" height="24" rx="2" fill="#8D7A67" />
          <circle cx="195" cy="158" r="9" fill="#FAF7F2" stroke="#CFC5B4" strokeWidth="1.5" />
        </svg>
      )}

      {variant === 'console' && (
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 h-4/5 w-4/5 drop-shadow-[0_14px_18px_rgba(26,24,22,0.12)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ambient wall light & screen silhouette */}
          <rect x="86" y="34" width="148" height="82" rx="3" fill="#23201E" />
          <rect x="90" y="38" width="140" height="74" rx="1.5" fill="#312D2A" />
          {/* Floating console body */}
          <ellipse cx="160" cy="176" rx="115" ry="8" fill="#1A1816" fillOpacity="0.07" />
          <rect x="42" y="132" width="236" height="30" rx="2" fill="#6F3D22" />
          <rect x="42" y="132" width="236" height="4" fill="#8A4E2D" />
          {/* Three fluted cabinet bays */}
          <rect x="46" y="138" width="74" height="20" rx="1" fill="#5D321B" />
          <rect x="123" y="138" width="74" height="20" rx="1" fill="#292421" />
          <rect x="200" y="138" width="74" height="20" rx="1" fill="#5D321B" />
          {/* Fluting lines */}
          {[54, 62, 70, 78, 86, 94, 102, 110].map((x) => (
            <line key={x} x1={x} y1="140" x2={x} y2="156" stroke="#442312" strokeWidth="1.5" />
          ))}
          {[208, 216, 224, 232, 240, 248, 256, 264].map((x) => (
            <line key={x} x1={x} y1="140" x2={x} y2="156" stroke="#442312" strokeWidth="1.5" />
          ))}
          {/* Brass pulls & ceramic vase */}
          <rect x="150" y="147" width="20" height="2" rx="1" fill="#D6BA96" />
          <path d="M64 132C64 123 69 119 71 119C73 119 78 123 78 132H64Z" fill="#F7F3EC" />
        </svg>
      )}

      {variant === 'generic' && (
        <svg
          viewBox="0 0 240 180"
          className="relative z-10 h-3/4 w-3/4 opacity-80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="40" y="64" width="160" height="56" rx="8" fill="#8C4A27" fillOpacity="0.22" />
          <path
            d="M52 120V140M188 120V140M64 64V48C64 43.5817 67.5817 40 72 40H168C172.418 40 176 43.5817 176 48V64"
            stroke="#5D321B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="48" y="88" width="144" height="32" rx="4" fill="#6F3D22" fillOpacity="0.35" />
        </svg>
      )}

      <span className="relative z-10 mt-1 text-[11px] font-medium tracking-[0.14em] text-[#5C5349] uppercase">
        Studio Architectural Render
      </span>
    </div>
  );
}
