import React from 'react';
import type { ArtworkVariant, SafeZone } from '../types/market';

export const InhaCampusHeroIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 360 180"
      className="w-full h-full object-cover select-none"
      aria-label="인하공업전문대학 캠퍼스 및 상징 비행기 일러스트"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9BD4FF" />
          <stop offset="55%" stopColor="#D7EEFF" />
          <stop offset="100%" stopColor="#FFF5E8" />
        </linearGradient>
        <linearGradient id="lawnGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DC96E" />
          <stop offset="100%" stopColor="#58AE54" />
        </linearGradient>
        <linearGradient id="buildingGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4967E" />
          <stop offset="100%" stopColor="#C8755F" />
        </linearGradient>
        <linearGradient id="planeBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EBF5FF" />
          <stop offset="100%" stopColor="#C3DCFA" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="360" height="180" fill="url(#skyGrad)" />

      {/* Sun glow */}
      <circle cx="305" cy="36" r="28" fill="#FFF7D6" opacity="0.7" />
      <circle cx="305" cy="36" r="16" fill="#FFE69A" opacity="0.85" />

      {/* Soft clouds */}
      <g fill="#FFFFFF" opacity="0.85">
        <ellipse cx="64" cy="30" rx="28" ry="10" />
        <ellipse cx="82" cy="26" rx="20" ry="11" />
        <ellipse cx="220" cy="28" rx="34" ry="9" />
        <ellipse cx="240" cy="24" rx="20" ry="10" />
      </g>

      {/* Distant trees */}
      <circle cx="38" cy="108" r="26" fill="#77BE6B" />
      <circle cx="68" cy="112" r="20" fill="#68B05E" />
      <circle cx="315" cy="106" r="28" fill="#6BB863" />
      <circle cx="342" cy="114" r="22" fill="#5CA855" />

      {/* Main Brick Campus Building */}
      <rect x="165" y="48" width="132" height="68" rx="4" fill="url(#buildingGrad)" />
      <rect x="162" y="44" width="138" height="7" rx="2" fill="#9E5645" />
      {/* Building Center Pediment */}
      <rect x="208" y="34" width="46" height="18" rx="3" fill="#F2F4FA" />
      <rect x="210" y="36" width="42" height="14" rx="2" fill="#4A3298" />
      <text
        x="231"
        y="46"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8"
        fontWeight="700"
      >
        인하공전
      </text>
      {/* Windows Grid */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={174 + col * 19}
            y={58 + row * 15}
            width="12"
            height="10"
            rx="1.5"
            fill="#CFE6FF"
            stroke="#A85C49"
            strokeWidth="0.7"
          />
        )),
      )}
      {/* Entrance */}
      <rect x="219" y="96" width="24" height="20" rx="2" fill="#4A3298" opacity="0.85" />
      <rect x="223" y="100" width="16" height="16" rx="1" fill="#BCE0FF" />

      {/* Campus Lawn & Pathway */}
      <rect x="0" y="114" width="360" height="66" fill="url(#lawnGrad)" />
      <path d="M 150 180 L 210 116 L 252 116 L 298 180 Z" fill="#EFE4D6" />
      <path d="M 155 180 L 212 116 L 248 116 L 292 180 Z" fill="#F7EFE4" />

      {/* Iconic Inha Technical College Airplane on Left Lawn */}
      <g transform="translate(14, 48)">
        {/* Shadow */}
        <ellipse cx="64" cy="76" rx="52" ry="7" fill="#3D7F3C" opacity="0.4" />
        {/* Tail fin */}
        <path d="M 12 42 L 2 14 L 18 14 L 30 38 Z" fill="#1D6FC2" />
        <circle cx="13" cy="24" r="4.5" fill="#FFFFFF" />
        <path d="M 10 24 Q 13 21 16 24 Q 13 27 10 24" fill="#E63946" />
        {/* Left wing */}
        <path d="M 48 48 L 16 62 L 26 66 L 68 52 Z" fill="#DCEBFA" stroke="#9FC3EA" strokeWidth="1" />
        {/* Fuselage */}
        <path
          d="M 14 42 Q 18 33 44 33 L 106 33 Q 130 34 138 44 Q 132 52 106 52 L 38 52 Q 16 51 14 42 Z"
          fill="url(#planeBody)"
          stroke="#A8C8EA"
          strokeWidth="1"
        />
        {/* Blue cheatline */}
        <path d="M 20 43 L 128 43" stroke="#1D6FC2" strokeWidth="2.5" />
        {/* Cockpit windows */}
        <path d="M 118 37 L 130 39 L 128 42 L 118 41 Z" fill="#23416B" />
        {/* Passenger windows */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
          <rect key={idx} x={42 + idx * 9} y="37.5" width="4.5" height="3.2" rx="1" fill="#3B6EA5" />
        ))}
        {/* Right wing & Engine */}
        <path d="M 64 47 L 95 66 L 108 65 L 82 47 Z" fill="#EAF4FF" stroke="#9FC3EA" strokeWidth="1" />
        <rect x="76" y="54" width="14" height="7" rx="3.5" fill="#4682C4" />
        {/* Landing gear */}
        <line x1="115" y1="52" x2="115" y2="66" stroke="#475569" strokeWidth="2" />
        <circle cx="115" cy="67" r="3.5" fill="#1E293B" />
        <line x1="65" y1="52" x2="65" y2="68" stroke="#475569" strokeWidth="2" />
        <circle cx="65" cy="69" r="4" fill="#1E293B" />
      </g>

      {/* Cherry Blossom / Campus Trees */}
      <g>
        <rect x="292" y="102" width="6" height="24" rx="2" fill="#8B5A3C" />
        <circle cx="295" cy="92" r="18" fill="#FBCFE8" opacity="0.92" />
        <circle cx="282" cy="96" r="13" fill="#F9A8D4" opacity="0.88" />
        <circle cx="308" cy="97" r="14" fill="#FDE2EE" opacity="0.95" />
      </g>

      {/* Stylized Students Walking on Campus */}
      {[
        { x: 186, y: 128, shirt: '#4A3298', hair: '#1E293B' },
        { x: 205, y: 132, shirt: '#F97316', hair: '#334155' },
        { x: 238, y: 126, shirt: '#2563EB', hair: '#0F172A' },
        { x: 256, y: 131, shirt: '#EC4899', hair: '#3F2E26' },
      ].map((st, idx) => (
        <g key={idx} transform={`translate(${st.x}, ${st.y})`}>
          <ellipse cx="5" cy="24" rx="6" ry="2.2" fill="#000000" opacity="0.12" />
          <rect x="2" y="10" width="6" height="12" rx="3" fill={st.shirt} />
          <circle cx="5" cy="5.5" r="4.2" fill="#FCD5B5" />
          <path d="M 1 5 Q 5 0 9 5" fill={st.hair} />
        </g>
      ))}
    </svg>
  );
};

interface InhaCampusMapSvgProps {
  zones: SafeZone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
}

export const InhaCampusMapSvg: React.FC<InhaCampusMapSvgProps> = ({
  zones,
  selectedZoneId,
  onSelectZone,
}) => {
  return (
    <svg
      viewBox="0 0 340 165"
      className="w-full h-full select-none"
      aria-label="인하공업전문대학 캠퍼스 안심 거래존 지도"
    >
      {/* Map base */}
      <rect width="340" height="165" fill="#E8F0EE" />
      {/* Green campus parks */}
      <rect x="18" y="18" width="120" height="55" rx="10" fill="#D5EBDD" />
      <rect x="175" y="16" width="142" height="68" rx="12" fill="#D5EBDD" />
      <rect x="92" y="92" width="190" height="60" rx="10" fill="#DCEEE2" />

      {/* Roads */}
      <path d="M 0 84 L 340 84" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M 155 0 L 155 165" stroke="#FFFFFF" strokeWidth="9" />
      <path d="M 55 0 L 82 165" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M 272 22 L 296 165" stroke="#F8FAFC" strokeWidth="6" />

      {/* Subtle highway/district label like Incheon map */}
      <text x="235" y="64" fill="#64748B" fontSize="10" fontWeight="700" opacity="0.65">
        Incheon
      </text>
      <text x="228" y="76" fill="#64748B" fontSize="10" fontWeight="700" opacity="0.65">
        인천광역시
      </text>

      {/* Campus Building Blocks */}
      <g fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.8">
        <rect x="178" y="28" width="38" height="22" rx="4" />
        <rect x="224" y="66" width="44" height="24" rx="4" />
        <rect x="96" y="102" width="46" height="24" rx="4" />
        <rect x="238" y="114" width="42" height="24" rx="4" />
        <rect x="64" y="42" width="34" height="22" rx="4" />
      </g>
      <g fill="#475569" fontSize="7.5" fontWeight="600" textAnchor="middle">
        <text x="197" y="42">4호관</text>
        <text x="246" y="81">7호관</text>
        <text x="119" y="117">종합연구관</text>
        <text x="259" y="129">학생회관</text>
        <text x="81" y="56">정문</text>
      </g>

      {/* My location indicator (4호관) */}
      <circle cx="197" cy="48" r="12" fill="#3B82F6" opacity="0.18" />
      <circle cx="197" cy="48" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />

      {/* Interactive Safe Zone Pins */}
      {zones.map((zone) => {
        const isSelected = zone.id === selectedZoneId;
        return (
          <g
            key={zone.id}
            transform={`translate(${zone.mapX}, ${zone.mapY})`}
            onClick={() => onSelectZone(zone.id)}
            className="cursor-pointer"
          >
            {isSelected && (
              <circle cx="0" cy="0" r="16" fill="#4A3298" opacity="0.22" />
            )}
            <circle
              cx="0"
              cy="0"
              r={isSelected ? 10 : 7.5}
              fill={isSelected ? '#4A3298' : '#FFFFFF'}
              stroke={isSelected ? '#FFFFFF' : '#4A3298'}
              strokeWidth="2"
            />
            <circle
              cx="0"
              cy="0"
              r={isSelected ? 3.5 : 2.5}
              fill={isSelected ? '#FFFFFF' : '#4A3298'}
            />
          </g>
        );
      })}
    </svg>
  );
};

interface ProductIllustrationProps {
  variant: ArtworkVariant;
  title: string;
  customImageUrl?: string;
  className?: string;
}

export const ProductIllustration: React.FC<ProductIllustrationProps> = ({
  variant,
  title,
  customImageUrl,
  className = 'w-full h-full',
}) => {
  if (customImageUrl) {
    return (
      <img
        src={customImageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        className={`${className} object-cover`}
      />
    );
  }

  switch (variant) {
    case 'statics-book':
      return (
        <svg viewBox="0 0 320 240" className={`${className} select-none`} aria-label={title}>
          {/* Library oak desk */}
          <defs>
            <linearGradient id="oakDesk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7B38A" />
              <stop offset="100%" stopColor="#B98D5F" />
            </linearGradient>
            <linearGradient id="bookCover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263B59" />
              <stop offset="100%" stopColor="#142338" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="#E7D8C5" />
          {/* Blurred background library students */}
          <rect width="320" height="58" fill="#8B735B" opacity="0.45" />
          <rect x="20" y="10" width="60" height="44" rx="4" fill="#FDF6EC" opacity="0.65" />
          <rect x="115" y="14" width="82" height="40" rx="4" fill="#6F5944" opacity="0.4" />
          {/* Desk surface */}
          <rect y="54" width="320" height="186" fill="url(#oakDesk)" />
          {/* Book shadow */}
          <polygon points="34,205 178,225 224,142 96,120" fill="#6A4829" opacity="0.28" />
          {/* Thick Vector Mechanics / Statics Book */}
          <g transform="translate(24, 52) rotate(-6)">
            <rect x="12" y="18" width="142" height="156" rx="5" fill="#F4F1EA" />
            <rect x="8" y="10" width="142" height="156" rx="5" fill="url(#bookCover)" />
            <rect x="8" y="10" width="14" height="156" rx="3" fill="#0E1929" />
            <text x="30" y="42" fill="#FFFFFF" fontSize="16" fontWeight="800">
              벡터 역학
            </text>
            <text x="30" y="59" fill="#CBD5E1" fontSize="9.5" fontWeight="600">
              정역학 9판 (SI 단위계)
            </text>
            {/* Vector diagram graphic */}
            <polygon points="48,124 114,124 88,82" fill="none" stroke="#F97316" strokeWidth="2.5" />
            <line x1="88" y1="82" x2="124" y2="74" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="88" cy="82" r="3.5" fill="#FACC15" />
            <rect x="30" y="138" width="46" height="14" rx="2" fill="#DC2626" />
            <text x="53" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700">
              McGraw-Hill
            </text>
          </g>
          {/* Sticky Notes & Study Cards */}
          <g transform="translate(198, 92) rotate(5)">
            <rect x="0" y="0" width="52" height="44" rx="2" fill="#FEF08A" />
            <line x1="8" y1="14" x2="42" y2="14" stroke="#64748B" strokeWidth="1.5" />
            <line x1="8" y1="24" x2="36" y2="24" stroke="#64748B" strokeWidth="1.5" />
          </g>
          <g transform="translate(238, 128) rotate(-4)">
            <rect x="0" y="0" width="56" height="46" rx="2" fill="#BAE6FD" />
            <line x1="8" y1="14" x2="46" y2="14" stroke="#334155" strokeWidth="1.5" />
            <line x1="8" y1="24" x2="40" y2="24" stroke="#334155" strokeWidth="1.5" />
            <line x1="8" y1="34" x2="32" y2="34" stroke="#334155" strokeWidth="1.5" />
          </g>
          {/* Pen */}
          <g transform="translate(250, 185) rotate(-32)">
            <rect x="0" y="0" width="54" height="7" rx="3" fill="#1E293B" />
            <polygon points="54,0 64,3.5 54,7" fill="#94A3B8" />
          </g>
        </svg>
      );

    case 'thermo-book':
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#D5B895" />
          <rect width="240" height="44" fill="#7C624A" opacity="0.45" />
          <rect x="20" y="10" width="56" height="30" rx="4" fill="#FFF7ED" opacity="0.6" />
          {/* Open pages */}
          <path d="M 28 38 Q 118 46 120 62 L 120 144 Q 72 134 24 142 Z" fill="#FAF8F5" stroke="#CBD5E1" />
          <path d="M 212 38 Q 122 46 120 62 L 120 144 Q 168 134 216 142 Z" fill="#FFFFFF" stroke="#CBD5E1" />
          {/* Text lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <React.Fragment key={i}>
              <line x1="40" y1={66 + i * 12} x2="104" y2={66 + i * 12} stroke="#94A3B8" strokeWidth="2" />
              <line x1="134" y1={66 + i * 12} x2="198" y2={66 + i * 12} stroke="#94A3B8" strokeWidth="2" />
            </React.Fragment>
          ))}
          {/* Thermodynamics hardcover below */}
          <rect x="36" y="128" width="154" height="54" rx="5" fill="#1E293B" />
          <rect x="36" y="128" width="154" height="12" rx="3" fill="#EA580C" />
          <text x="50" y="158" fill="#FFFFFF" fontSize="12" fontWeight="800">
            THERMODYNAMICS
          </text>
          <text x="50" y="172" fill="#94A3B8" fontSize="8.5" fontWeight="600">
            공업열역학 최신판 · A+ 필기
          </text>
        </svg>
      );

    case 'drafting-kit':
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#E6EEF7" />
          {/* Blueprint paper */}
          <rect x="16" y="16" width="208" height="168" rx="4" fill="#F8FBFF" stroke="#BFDBFE" />
          <path d="M 24 150 L 200 150 M 40 30 L 40 170" stroke="#93C5FD" strokeWidth="1" strokeDasharray="3 3" />
          {/* Open Navy Case */}
          <rect x="34" y="34" width="172" height="132" rx="12" fill="#1E3A5F" />
          <rect x="42" y="42" width="156" height="116" rx="8" fill="#0F233D" />
          {/* Metallic Compass & Dividers */}
          <g stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <line x1="78" y1="60" x2="62" y2="134" />
            <line x1="78" y1="60" x2="94" y2="134" />
            <circle cx="78" cy="56" r="5" fill="#94A3B8" stroke="none" />
            <line x1="122" y1="64" x2="110" y2="128" />
            <line x1="122" y1="64" x2="134" y2="128" />
            <circle cx="122" cy="60" r="4.5" fill="#94A3B8" stroke="none" />
          </g>
          {/* Precision ruler & triangle */}
          <rect x="150" y="54" width="32" height="92" rx="3" fill="#334155" stroke="#64748B" />
          <polygon points="56,144 100,144 56,112" fill="#64748B" opacity="0.55" />
        </svg>
      );

    case 'aviation-scarf':
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#F4F3F0" />
          {/* Folded Silk Scarf */}
          <path
            d="M 62 24 C 95 16, 152 18, 178 44 C 194 60, 184 96, 154 96 C 122 96, 102 68, 74 78 C 52 84, 48 34, 62 24 Z"
            fill="#1E3A6D"
          />
          <path
            d="M 74 36 C 102 28, 146 32, 166 50"
            stroke="#FBBF24"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 94 64 C 120 76, 148 76, 166 64"
            stroke="#93C5FD"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Hairnets */}
          <circle cx="72" cy="140" r="24" fill="#1E293B" />
          <circle cx="72" cy="140" r="19" fill="none" stroke="#475569" strokeDasharray="3 2" />
          <circle cx="126" cy="144" r="20" fill="#334155" />
          {/* Wing Pin Box */}
          <rect x="158" y="114" width="54" height="46" rx="5" fill="#1E293B" />
          <rect x="163" y="119" width="44" height="36" rx="3" fill="#F8FAFC" />
          <path d="M 171 137 L 199 137 L 193 132 L 177 132 Z" fill="#D97706" />
        </svg>
      );

    case 'humidifier':
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#F1ECE4" />
          {/* Bed & Table */}
          <rect y="128" width="240" height="72" fill="#D6B48F" />
          {/* Mist */}
          <path d="M 120 56 Q 112 38 124 22 Q 134 36 122 56" fill="#FFFFFF" opacity="0.7" />
          {/* Potted plant */}
          <rect x="34" y="102" width="32" height="30" rx="5" fill="#B45309" />
          <circle cx="44" cy="92" r="12" fill="#4D7C0F" />
          <circle cx="58" cy="88" r="11" fill="#65A30D" />
          {/* White Mini Humidifier */}
          <rect x="94" y="62" width="52" height="72" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="94" y="84" width="52" height="5" fill="#E2E8F0" />
          <circle cx="120" cy="112" r="4" fill="#38BDF8" />
          {/* Coffee mug */}
          <rect x="168" y="106" width="28" height="26" rx="5" fill="#FDE68A" />
        </svg>
      );

    case 'ipad-air':
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#EEF2FF" />
          {/* iPad */}
          <rect x="44" y="24" width="132" height="154" rx="12" fill="#1E293B" />
          <rect x="51" y="31" width="118" height="140" rx="7" fill="#6366F1" />
          <circle cx="110" cy="100" r="36" fill="#A5B4FC" opacity="0.45" />
          <text x="110" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
            iPad Air 5
          </text>
          <text x="110" y="114" textAnchor="middle" fill="#E0E7FF" fontSize="9">
            64GB · S급
          </text>
          {/* Apple Pencil */}
          <g transform="translate(190, 34)">
            <rect x="0" y="0" width="9" height="126" rx="4.5" fill="#FFFFFF" stroke="#CBD5E1" />
            <polygon points="0,126 9,126 4.5,138" fill="#E2E8F0" />
          </g>
        </svg>
      );

    case 'varsity-jacket':
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#F1F5F9" />
          {/* Sleeves */}
          <path d="M 68 42 L 32 76 L 46 138 L 70 132 L 72 68 Z" fill="#FFFFFF" stroke="#CBD5E1" />
          <path d="M 172 42 L 208 76 L 194 138 L 170 132 L 168 68 Z" fill="#FFFFFF" stroke="#CBD5E1" />
          {/* Torso */}
          <rect x="68" y="38" width="104" height="122" rx="14" fill="#1E2B58" />
          {/* Collar & Buttons */}
          <path d="M 96 38 Q 120 56 144 38" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="120" y1="54" x2="120" y2="156" stroke="#334155" strokeWidth="2" />
          {[68, 92, 116, 140].map((y) => (
            <circle key={y} cx="120" cy={y} r="3" fill="#E2E8F0" />
          ))}
          <text x="95" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            INHA
          </text>
          <text x="95" y="100" textAnchor="middle" fill="#93C5FD" fontSize="7.5" fontWeight="700">
            AERO
          </text>
        </svg>
      );

    case 'calculator':
    default:
      return (
        <svg viewBox="0 0 240 200" className={`${className} select-none`} aria-label={title}>
          <rect width="240" height="200" fill="#ECFDF5" />
          <rect x="68" y="20" width="104" height="160" rx="12" fill="#1E293B" />
          <rect x="78" y="34" width="84" height="36" rx="4" fill="#CBD5E1" />
          <text x="154" y="58" textAnchor="end" fill="#0F172A" fontSize="13" fontWeight="700">
            sin(45°)=0.707
          </text>
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={80 + col * 21}
                y={84 + row * 21}
                width="16"
                height="15"
                rx="3"
                fill={row === 3 && col === 3 ? '#F97316' : '#475569'}
              />
            )),
          )}
        </svg>
      );
  }
};
