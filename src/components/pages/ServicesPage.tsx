import React, { useEffect, useId, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { SeoHead } from '../common/SeoHead';
import { ServiceVideoModal } from '../modals/ServiceVideoModal';
import {
  ECOSYSTEM_SERVICES,
  type EcosystemServiceItem,
} from '../sections/DigitalGrowthEcosystem';
import { SERVICES_SEO } from '../../seo/routes';
import { getSakuraConstructor, type SakuraColor } from '../../utils/sakura';

interface ServicesPageProps {
  onOpenProjectPlanner: () => void;
}

interface TreeLeafEntry {
  serviceId: string;
  side: 'left' | 'right';
  displayTitle: string;
  leafFrom: string;
  leafMid: string;
  leafTo: string;
  swayDuration: string;
  swayDelay: string;
}

/**
 * Top-to-bottom alternating botanical leaves on the Crivorra growth tree.
 */
const TREE_LEAF_LAYOUT: TreeLeafEntry[] = [
  {
    serviceId: 'search-engine-optimisation',
    side: 'left',
    displayTitle: 'Search Engine Optimisation (SEO)',
    leafFrom: '#16A34A',
    leafMid: '#15803D',
    leafTo: '#14532D',
    swayDuration: '3.5s',
    swayDelay: '-0.3s',
  },
  {
    serviceId: 'geo-aeo',
    side: 'right',
    displayTitle:
      'Answer Engine Optimisation (AEO) & Generative Engine Optimisation (GEO)',
    leafFrom: '#22C55E',
    leafMid: '#16A34A',
    leafTo: '#166534',
    swayDuration: '4.1s',
    swayDelay: '-1.4s',
  },
  {
    serviceId: 'social-media-management',
    side: 'left',
    displayTitle: 'Social Media Management',
    leafFrom: '#10B981',
    leafMid: '#059669',
    leafTo: '#065F46',
    swayDuration: '3.8s',
    swayDelay: '-2.1s',
  },
  {
    serviceId: 'google-my-business',
    side: 'right',
    displayTitle: 'Google My Business',
    leafFrom: '#4ADE80',
    leafMid: '#16A34A',
    leafTo: '#15803D',
    swayDuration: '3.4s',
    swayDelay: '-0.9s',
  },
  {
    serviceId: 'brand-management',
    side: 'left',
    displayTitle: 'Brand Management',
    leafFrom: '#22C55E',
    leafMid: '#15803D',
    leafTo: '#14532D',
    swayDuration: '4.3s',
    swayDelay: '-2.7s',
  },
  {
    serviceId: 'google-analytics',
    side: 'right',
    displayTitle: 'Google Analytics',
    leafFrom: '#16A34A',
    leafMid: '#047857',
    leafTo: '#064E3B',
    swayDuration: '3.7s',
    swayDelay: '-1.8s',
  },
  {
    serviceId: 'google-ad-run',
    side: 'left',
    displayTitle: 'Google Ad Run',
    leafFrom: '#34D399',
    leafMid: '#059669',
    leafTo: '#065F46',
    swayDuration: '3.9s',
    swayDelay: '-0.6s',
  },
  {
    serviceId: 'meta-ad-run',
    side: 'right',
    displayTitle: 'Meta Ad Run',
    leafFrom: '#22C55E',
    leafMid: '#16A34A',
    leafTo: '#14532D',
    swayDuration: '4.2s',
    swayDelay: '-2.4s',
  },
];

interface LeafNodeProps {
  entry: TreeLeafEntry;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
  orientation: 'left' | 'right';
}

const BotanicalLeafNode: React.FC<LeafNodeProps> = ({
  entry,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  orientation,
}) => {
  const uid = useId().replace(/:/g, '');
  const isLeft = orientation === 'left';
  const isLongTitle = entry.displayTitle.length > 36;
  const gradId = `leaf-grad-${uid}`;
  const highlightId = `leaf-shine-${uid}`;
  const shimmerId = `leaf-glint-${uid}`;
  const clipId = `leaf-clip-${uid}`;

  return (
    <div
      className={isLeft ? 'animate-leaf-left' : 'animate-leaf-right'}
      style={
        {
          '--leaf-duration': entry.swayDuration,
          '--leaf-delay': entry.swayDelay,
        } as React.CSSProperties
      }
    >
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        aria-label={`Watch ${entry.displayTitle} video`}
        title={`Click to watch ${entry.displayTitle}`}
        className={`group relative w-full max-w-[420px] ${
          isLongTitle
            ? 'min-h-[110px] sm:min-h-[136px] px-8 sm:px-14'
            : 'min-h-[96px] sm:min-h-[124px] px-8 sm:px-14'
        } flex items-center justify-center py-4 sm:py-5 cursor-pointer select-none transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4 rounded-full ${
          isHovered ? 'scale-[1.06]' : 'hover:scale-[1.06]'
        }`}
      >
        {/* Floating firefly sparkles on hover to invite interaction */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 ${
            isLeft ? 'left-10' : 'right-10'
          } w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_10px_#FCD34D] transition-opacity duration-300 animate-firefly ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1.5 ${
            isLeft ? 'left-20' : 'right-20'
          } w-1.5 h-1.5 rounded-full bg-lime-300 shadow-[0_0_8px_#BEF264] transition-opacity duration-300 animate-firefly ${
            isHovered ? 'opacity-90' : 'opacity-0'
          }`}
          style={{ animationDelay: '-1.1s' }}
        />

        {/* Realistic Botanical SVG Leaf Blade */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 136"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full overflow-visible transition-all duration-300 ${
            isLeft ? '' : '-scale-x-100'
          }`}
          style={{
            filter: isHovered
              ? 'drop-shadow(0 18px 30px rgba(21, 128, 61, 0.45))'
              : 'drop-shadow(0 10px 18px rgba(20, 83, 45, 0.22))',
          }}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={entry.leafFrom} />
              <stop offset="55%" stopColor={entry.leafMid} />
              <stop offset="100%" stopColor={entry.leafTo} />
            </linearGradient>
            <linearGradient id={highlightId} x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#052E16" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id={shimmerId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#FEF9C3" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <clipPath id={clipId}>
              <path d="M 394 68 C 338 22, 260 6, 178 8 C 102 10, 42 36, 6 66 C 42 98, 102 126, 178 128 C 260 130, 338 114, 394 68 Z" />
            </clipPath>
          </defs>

          {/* Outer Leaf Silhouette (tip on left at x=6, petiole stem on right at x=394) */}
          <path
            d="M 394 68 C 338 22, 260 6, 178 8 C 102 10, 42 36, 6 66 C 42 98, 102 126, 178 128 C 260 130, 338 114, 394 68 Z"
            fill={`url(#${gradId})`}
            stroke={isHovered ? '#BEF264' : '#14532D'}
            strokeOpacity={isHovered ? '0.85' : '0.55'}
            strokeWidth={isHovered ? '2.6' : '2.2'}
          />

          {/* Glossy Top Sunlight Sheen */}
          <path
            d="M 384 67 C 330 26, 256 12, 178 13 C 108 14, 52 38, 18 65 C 88 52, 230 50, 384 67 Z"
            fill={`url(#${highlightId})`}
          />

          {/* Periodic Sunlight Glint Sweeping Across Leaf */}
          <g clipPath={`url(#${clipId})`}>
            <rect
              x="0"
              y="-10"
              width="120"
              height="160"
              fill={`url(#${shimmerId})`}
              className="animate-leaf-shimmer"
            />
          </g>

          {/* Central Midrib Vein */}
          <path
            d="M 392 68 Q 210 64 16 66"
            fill="none"
            stroke="#DCFCE7"
            strokeOpacity="0.45"
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Lateral Leaf Veins */}
          <path
            d="M 316 66 Q 282 40 236 26"
            fill="none"
            stroke="#DCFCE7"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 244 65 Q 208 38 158 24"
            fill="none"
            stroke="#DCFCE7"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 168 65 Q 134 40 90 32"
            fill="none"
            stroke="#DCFCE7"
            strokeOpacity="0.28"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 316 67 Q 282 94 236 108"
            fill="none"
            stroke="#BBF7D0"
            strokeOpacity="0.26"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 244 66 Q 208 94 158 110"
            fill="none"
            stroke="#BBF7D0"
            strokeOpacity="0.26"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 168 66 Q 134 92 90 102"
            fill="none"
            stroke="#BBF7D0"
            strokeOpacity="0.24"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Glistening Morning Dewdrop Play-Orb at Outer Leaf Tip */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
            isLeft ? '-left-1.5 sm:-left-2.5' : '-right-1.5 sm:-right-2.5'
          } z-20 flex items-center justify-center`}
        >
          <span className="animate-dewdrop-bob relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-gradient-to-br from-white via-emerald-100 to-lime-300 border border-emerald-500/60 shadow-[0_4px_14px_rgba(16,185,129,0.5)] transition-transform duration-300 group-hover:scale-115 group-hover:from-amber-100 group-hover:to-amber-300 group-hover:border-amber-500">
            <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping" />
            <Play className="relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-900 fill-emerald-700 ml-0.5" />
          </span>
        </span>

        {/* ONLY Main Heading in Cursive */}
        <span
          className={`relative z-10 font-cursive font-bold ${
            isLongTitle
              ? 'text-[15.5px] sm:text-[19px] md:text-[19px] lg:text-[21px] leading-[1.16]'
              : 'text-[19.5px] sm:text-[24px] md:text-[25px] lg:text-[28px] leading-[1.15]'
          } text-white text-center drop-shadow-[0_2px_4px_rgba(5,46,22,0.65)] tracking-wide`}
        >
          {entry.displayTitle}
        </span>
      </button>
    </div>
  );
};

const SERVICES_TREE_PETAL_COLORS: SakuraColor[] = [
  {
    gradientColorStart: 'rgba(74, 222, 128, 0.85)',
    gradientColorEnd: 'rgba(22, 163, 74, 0.85)',
    gradientColorDegree: 120,
  },
  {
    gradientColorStart: 'rgba(110, 231, 183, 0.85)',
    gradientColorEnd: 'rgba(16, 185, 129, 0.85)',
    gradientColorDegree: 135,
  },
  {
    gradientColorStart: 'rgba(190, 242, 100, 0.85)',
    gradientColorEnd: 'rgba(101, 163, 13, 0.82)',
    gradientColorDegree: 120,
  },
  {
    gradientColorStart: 'rgba(254, 240, 138, 0.88)',
    gradientColorEnd: 'rgba(250, 204, 21, 0.82)',
    gradientColorDegree: 125,
  },
  {
    gradientColorStart: 'rgba(220, 252, 231, 0.92)',
    gradientColorEnd: 'rgba(134, 239, 172, 0.85)',
    gradientColorDegree: 115,
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenProjectPlanner,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [videoService, setVideoService] = useState<EcosystemServiceItem | null>(
    null,
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const Sakura = getSakuraConstructor();
    const sakura = new Sakura('#services-sakura-canvas', {
      fallSpeed: 1.35,
      minSize: 10,
      maxSize: 17,
      delay: 360,
      colors: SERVICES_TREE_PETAL_COLORS,
      hideScrollbars: false,
      position: 'absolute',
    });

    return () => {
      sakura.stop(false);
    };
  }, []);

  const serviceMap = React.useMemo(() => {
    const map = new Map<string, EcosystemServiceItem>();
    for (const item of ECOSYSTEM_SERVICES) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0F1D] relative">
      <SeoHead {...SERVICES_SEO} />

      {/* Falling tree blossoms/petals scoped strictly to the Services page */}
      <div
        id="services-sakura-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      />

      {/* TREE STRUCTURE SECTION */}
      <section
        className="relative pt-28 sm:pt-36 md:pt-40 pb-14 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at 50% 15%, #F0FDF4 0%, #F8FAFC 45%, #FCFCFD 100%)',
        }}
      >
        {/* Subtle botanical daylight aura */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[720px] h-[520px] rounded-full bg-gradient-to-b from-emerald-200/25 via-green-100/15 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-grid-subtle opacity-35 pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="sr-only">Crivorra Digitals Growth Services</h1>

          {/* 1. TOP CROWN: TREE-THEMED CRIVORRA DIGITALS ORB LOGO */}
          <div className="relative flex flex-col items-center pt-2">
            {/* Subtle organic whisper prompt encouraging clicks */}
            <div className="relative z-20 mb-5 sm:mb-6 md:mb-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/90 text-emerald-800 shadow-xs backdrop-blur-xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-mono-code text-[11px] font-bold tracking-wide">
                Tap any swaying leaf to watch its story
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="relative z-20 w-[164px] h-[164px] sm:w-[208px] sm:h-[208px] md:w-[248px] md:h-[248px]"
            >
              {/* Warm sunlit canopy outer halo */}
              <div
                className="absolute -inset-3 rounded-full blur-2xl opacity-55 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(34,197,94,0.34) 0%, rgba(132,204,22,0.22) 48%, transparent 80%)',
                }}
              />

              {/* Rotating botanical vine orbital tracks with orbiting leaf-buds */}
              <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-full border-2 border-dashed border-emerald-600/35 animate-[spin_40s_linear_infinite] pointer-events-none">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-tl-full rounded-br-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] rotate-45" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-tl-full rounded-br-full bg-lime-500 shadow-[0_0_8px_rgba(132,204,22,0.7)] -rotate-45" />
              </div>
              <div className="absolute -inset-5 sm:-inset-6 rounded-full border border-emerald-500/25 animate-[spin_60s_linear_infinite_reverse] pointer-events-none">
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_10px_#FCD34D]" />
              </div>

              {/* Botanical Glass Orb with Official CRIVORRA Brand Logo */}
              <div
                className="relative w-full h-full rounded-full bg-gradient-to-b from-white via-emerald-50/45 to-green-50/70 backdrop-blur-xl border-2 border-emerald-200/90 shadow-2xl p-3 sm:p-4 flex items-center justify-center text-center"
                style={{
                  boxShadow:
                    '0 22px 50px -10px rgba(21,128,61,0.22), 0 0 32px -5px rgba(74,222,128,0.22), inset 0 2px 4px rgba(255,255,255,0.95)',
                }}
              >
                <BrandLogo
                  size="xl"
                  imgClassName="w-[118px] sm:w-[152px] md:w-[180px] max-w-[82%] max-h-[82%] h-auto object-contain"
                  className="w-full items-center justify-center text-center"
                  showTagline={false}
                />
              </div>

              {/* Twin cradling leaves where woody trunk connects into the crown */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 34"
                fill="none"
                className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-auto z-30"
              >
                <path
                  d="M 58 26 C 42 12, 22 6, 6 14 C 18 28, 38 30, 58 26 Z"
                  fill="#16A34A"
                  stroke="#14532D"
                  strokeWidth="1.2"
                />
                <path
                  d="M 62 26 C 78 12, 98 6, 114 14 C 102 28, 82 30, 62 26 Z"
                  fill="#22C55E"
                  stroke="#14532D"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>
          </div>

          {/* Mobile-only curved upper stem connecting centered crown orb to left trunk */}
          <div
            aria-hidden="true"
            className="md:hidden relative h-12 -mt-3 pointer-events-none"
          >
            <svg
              viewBox="0 0 100 56"
              preserveAspectRatio="none"
              className="absolute top-0 left-[26px] w-[calc(50%-26px)] h-full overflow-visible"
            >
              <path
                d="M 100 0 C 100 32, 0 22, 0 56"
                fill="none"
                stroke="#4E2F18"
                strokeWidth="16"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 100 0 C 100 32, 0 22, 0 56"
                fill="none"
                stroke="#8B5A2B"
                strokeWidth="8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* 2. CENTRAL WOODY TRUNK + ALTERNATING SHAKING LEAF BRANCHES */}
          <div className="relative md:-mt-4 pt-2 md:pt-12 pb-6 md:pb-8">
            {/* Continuous woody bark trunk:
                - Desktop: centered at 50%
                - Mobile: aligned at left-[26px] */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-[26px] md:left-1/2 -translate-x-1/2 w-4 md:w-5 z-0 rounded-full shadow-md"
              style={{
                background:
                  'linear-gradient(90deg, #4E2F18 0%, #8B5A2B 35%, #A47148 52%, #6B4226 80%, #3E2412 100%)',
              }}
            >
              {/* Subtle bark ridge lines */}
              <div className="w-[1.5px] h-full mx-auto bg-[#D4A373]/25" />
            </div>

            <div className="space-y-4 sm:space-y-5 md:space-y-3">
              {TREE_LEAF_LAYOUT.map((entry, idx) => {
                const service = serviceMap.get(entry.serviceId);
                if (!service) return null;

                const isLeftDesktop = entry.side === 'left';
                const isHovered = hoveredId === service.id;

                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: 'easeOut',
                    }}
                    className={`relative ${idx > 0 ? 'md:-mt-4' : ''}`}
                  >
                    {/* DESKTOP ALTERNATING TREE ROW (md and above) */}
                    <div className="hidden md:grid md:grid-cols-[1fr_20px_1fr] items-center">
                      {/* LEFT BRANCH SLOT */}
                      <div className="flex items-center justify-end">
                        {isLeftDesktop ? (
                          <div className="flex items-center w-full justify-end">
                            <div className="w-full max-w-[420px] flex justify-end">
                              <BotanicalLeafNode
                                entry={entry}
                                isHovered={isHovered}
                                onMouseEnter={() => setHoveredId(service.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                onClick={() => setVideoService(service)}
                                orientation="left"
                              />
                            </div>
                            {/* Woody curved branch from trunk into leaf stem */}
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 80 54"
                              fill="none"
                              className="w-16 lg:w-20 h-13 shrink-0 -ml-2 -mr-1"
                            >
                              <path
                                d="M 4 27 Q 42 26 78 46"
                                stroke="#5C3A21"
                                strokeWidth="7"
                                strokeLinecap="round"
                              />
                              <path
                                d="M 4 27 Q 42 26 78 46"
                                stroke="#8B5A2B"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                              />
                              {/* Green petiole collar where leaf attaches */}
                              <circle cx="5" cy="27" r="4" fill="#15803D" />
                            </svg>
                          </div>
                        ) : (
                          <div aria-hidden="true" />
                        )}
                      </div>

                      {/* CENTER TRUNK WOOD KNOT */}
                      <div className="relative z-10 flex items-center justify-center h-full">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border-2 border-[#3E2412] transition-transform duration-300 ${
                            isHovered ? 'scale-125 bg-emerald-500' : 'bg-[#A47148]'
                          }`}
                        />
                      </div>

                      {/* RIGHT BRANCH SLOT */}
                      <div className="flex items-center justify-start">
                        {!isLeftDesktop ? (
                          <div className="flex items-center w-full justify-start">
                            {/* Woody curved branch from trunk into leaf stem */}
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 80 54"
                              fill="none"
                              className="w-16 lg:w-20 h-13 shrink-0 -ml-1 -mr-2"
                            >
                              <path
                                d="M 2 46 Q 38 26 76 27"
                                stroke="#5C3A21"
                                strokeWidth="7"
                                strokeLinecap="round"
                              />
                              <path
                                d="M 2 46 Q 38 26 76 27"
                                stroke="#8B5A2B"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                              />
                              {/* Green petiole collar where leaf attaches */}
                              <circle cx="75" cy="27" r="4" fill="#15803D" />
                            </svg>
                            <div className="w-full max-w-[420px] flex justify-start">
                              <BotanicalLeafNode
                                entry={entry}
                                isHovered={isHovered}
                                onMouseEnter={() => setHoveredId(service.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                onClick={() => setVideoService(service)}
                                orientation="right"
                              />
                            </div>
                          </div>
                        ) : (
                          <div aria-hidden="true" />
                        )}
                      </div>
                    </div>

                    {/* MOBILE TREE ROW (< md): left woody trunk with right-branching shaking leaves */}
                    <div className="flex md:hidden items-center pl-[26px] pr-2.5 sm:pr-4">
                      <div className="relative flex items-center shrink-0">
                        <span className="absolute -left-1.5 z-10 w-3 h-3 rounded-full border-2 border-[#3E2412] bg-[#A47148]" />
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 32 36"
                          fill="none"
                          className="w-7 sm:w-9 h-9 shrink-0 -mr-1.5"
                        >
                          <path
                            d="M 2 28 Q 13 18 30 18"
                            stroke="#5C3A21"
                            strokeWidth="5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 2 28 Q 13 18 30 18"
                            stroke="#8B5A2B"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <circle cx="29" cy="18" r="3" fill="#15803D" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0 max-w-[380px]">
                        <BotanicalLeafNode
                          entry={entry}
                          isHovered={isHovered}
                          onMouseEnter={() => setHoveredId(service.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          onClick={() => setVideoService(service)}
                          orientation="right"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile-only curved lower stem connecting left trunk back to centered terracotta pot */}
          <div
            aria-hidden="true"
            className="md:hidden relative h-12 -mt-6 pointer-events-none"
          >
            <svg
              viewBox="0 0 100 56"
              preserveAspectRatio="none"
              className="absolute top-0 left-[26px] w-[calc(50%-26px)] h-full overflow-visible"
            >
              <path
                d="M 0 0 C 0 34, 100 22, 100 56"
                fill="none"
                stroke="#4E2F18"
                strokeWidth="16"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 0 0 C 0 34, 100 22, 100 56"
                fill="none"
                stroke="#8B5A2B"
                strokeWidth="8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* 3. BOTTOM TERRACOTTA PLANTER POT (Rooted Tree Base) */}
          <div className="relative z-10 flex flex-col items-center -mt-5 md:-mt-11">
            <div className="relative flex flex-col items-center w-52 sm:w-64 md:w-80 lg:w-96">
              {/* Sprouting grass/moss tufts around the trunk base */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 28"
                fill="none"
                className="w-full h-auto -mb-3 relative z-10 pointer-events-none"
              >
                <path
                  d="M 118 26 Q 108 12 94 8 Q 110 14 124 26 Z"
                  fill="#16A34A"
                />
                <path
                  d="M 126 26 Q 120 8 110 4 Q 124 12 132 26 Z"
                  fill="#22C55E"
                />
                <path
                  d="M 154 26 Q 164 10 178 6 Q 164 15 148 26 Z"
                  fill="#16A34A"
                />
                <path
                  d="M 162 26 Q 174 14 188 11 Q 172 18 156 26 Z"
                  fill="#15803D"
                />
              </svg>

              <svg
                viewBox="0 0 280 126"
                fill="none"
                className="w-full h-auto drop-shadow-xl"
                role="img"
                aria-label="Growth tree terracotta planter pot"
              >
                <defs>
                  <linearGradient
                    id="clayRimGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#9A3B26" />
                    <stop offset="35%" stopColor="#D96B43" />
                    <stop offset="70%" stopColor="#B84B2E" />
                    <stop offset="100%" stopColor="#7C2D12" />
                  </linearGradient>
                  <linearGradient
                    id="clayBodyGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#C2593F" />
                    <stop offset="45%" stopColor="#A64028" />
                    <stop offset="100%" stopColor="#6D2614" />
                  </linearGradient>
                </defs>

                {/* Rich dark soil inside top opening */}
                <ellipse cx="140" cy="15" rx="116" ry="9" fill="#3E2723" />
                <ellipse cx="140" cy="15" rx="92" ry="5" fill="#271815" />

                {/* Tapered wide terracotta pot body */}
                <path
                  d="M 28 28 L 252 28 L 222 114 Q 219 122 206 122 L 74 122 Q 61 122 58 114 Z"
                  fill="url(#clayBodyGrad)"
                />

                {/* Soft curved clay highlight */}
                <path
                  d="M 48 30 L 70 116 L 90 116 L 72 30 Z"
                  fill="#FDBA74"
                  opacity="0.16"
                />

                {/* Rim shadow under lip */}
                <path
                  d="M 28 28 L 252 28 L 249 35 L 31 35 Z"
                  fill="#431407"
                  opacity="0.32"
                />

                {/* Decorative clay band */}
                <path
                  d="M 38 54 L 242 54 L 239 60 L 41 60 Z"
                  fill="#7C2D12"
                  opacity="0.38"
                />

                {/* Wide terracotta pot top rim */}
                <rect
                  x="10"
                  y="10"
                  width="260"
                  height="20"
                  rx="9"
                  fill="url(#clayRimGrad)"
                  stroke="#7C2D12"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />

                {/* Rim top highlight */}
                <line
                  x1="24"
                  y1="14"
                  x2="256"
                  y2="14"
                  stroke="#FED7AA"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA SECTION (Tree Theme) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-emerald-100/80 bg-gradient-to-b from-white to-emerald-50/40">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#052E16] via-[#064E3B] to-[#14532D] border border-emerald-700/60 text-white p-8 sm:p-12 shadow-2xl shadow-emerald-950/20 relative overflow-hidden text-center space-y-7">
          {/* Sunlit canopy glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-lime-400/15 blur-3xl pointer-events-none" />

          {/* Subtle botanical leaf silhouettes in corners */}
          <svg
            aria-hidden="true"
            viewBox="0 0 140 140"
            fill="none"
            className="pointer-events-none absolute -top-4 -left-4 w-36 h-36 opacity-15"
          >
            <path
              d="M 10 10 C 62 12, 112 48, 128 118 C 60 112, 20 72, 10 10 Z"
              fill="#4ADE80"
            />
            <path
              d="M 14 14 Q 68 62 124 114"
              stroke="#DCFCE7"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 140 140"
            fill="none"
            className="pointer-events-none absolute -bottom-4 -right-4 w-36 h-36 opacity-15 rotate-180"
          >
            <path
              d="M 10 10 C 62 12, 112 48, 128 118 C 60 112, 20 72, 10 10 Z"
              fill="#86EFAC"
            />
            <path
              d="M 14 14 Q 68 62 124 114"
              stroke="#DCFCE7"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <h2 className="font-display font-black text-2xl sm:text-4xl tracking-tight relative z-10">
            Ready to Grow Every Branch of Your Digital Presence?
          </h2>

          <div className="flex items-center justify-center pt-1 relative z-10">
            <button
              type="button"
              onClick={onOpenProjectPlanner}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#22C55E] via-[#16A34A] to-[#059669] text-white text-sm font-bold shadow-lg shadow-emerald-500/30 border border-emerald-300/30 hover:brightness-110 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start a Project</span>
            </button>
          </div>
        </div>
      </section>

      {/* REUSED VIDEO MODAL WITH TREE THEME FOR SERVICES PAGE */}
      <ServiceVideoModal
        service={videoService}
        onClose={() => setVideoService(null)}
        theme="tree"
      />
    </div>
  );
};
