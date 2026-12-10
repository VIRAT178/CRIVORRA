import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { EcosystemServiceItem } from '../sections/DigitalGrowthEcosystem';

interface ServiceVideoModalProps {
  service: EcosystemServiceItem | null;
  onClose: () => void;
  theme?: 'default' | 'tree';
}

const CornerLeafCluster: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 150 130"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Woody stem */}
    <path
      d="M 8 110 Q 34 54 92 22"
      stroke="#5C3A21"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    <path
      d="M 8 110 Q 34 54 92 22"
      stroke="#8B5A2B"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* Large back leaf */}
    <path
      d="M 28 62 C 12 28, 30 6, 70 6 C 72 36, 56 58, 28 62 Z"
      fill="#15803D"
      stroke="#052E16"
      strokeWidth="1.5"
    />
    <path
      d="M 30 58 Q 48 34 66 10"
      stroke="#BBF7D0"
      strokeOpacity="0.4"
      strokeWidth="1.4"
      strokeLinecap="round"
    />

    {/* Right-reaching vibrant leaf */}
    <path
      d="M 62 34 C 82 8, 120 6, 144 26 C 122 52, 88 54, 62 34 Z"
      fill="#22C55E"
      stroke="#14532D"
      strokeWidth="1.5"
    />
    <path
      d="M 66 34 Q 102 26 138 26"
      stroke="#DCFCE7"
      strokeOpacity="0.45"
      strokeWidth="1.4"
      strokeLinecap="round"
    />

    {/* Lower-left trailing leaf */}
    <path
      d="M 22 76 C 4 86, 2 112, 22 126 C 40 112, 42 88, 22 76 Z"
      fill="#16A34A"
      stroke="#14532D"
      strokeWidth="1.5"
    />
    <path
      d="M 22 80 Q 22 102 22 120"
      stroke="#BBF7D0"
      strokeOpacity="0.38"
      strokeWidth="1.3"
      strokeLinecap="round"
    />

    {/* Small bright sprout */}
    <path
      d="M 46 46 C 52 24, 72 16, 92 22 C 80 42, 62 48, 46 46 Z"
      fill="#4ADE80"
      stroke="#15803D"
      strokeWidth="1.2"
    />

    {/* Dewdrop highlight */}
    <circle cx="96" cy="24" r="3.2" fill="#FEF08A" opacity="0.85" />
  </svg>
);

const SideLeafSprig: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 96"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M 54 12 Q 44 48 54 84"
      stroke="#6B4226"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M 48 32 C 26 14, 6 20, 4 38 C 20 50, 38 46, 48 32 Z"
      fill="#16A34A"
      stroke="#14532D"
      strokeWidth="1.4"
    />
    <path
      d="M 45 34 Q 26 34 8 38"
      stroke="#DCFCE7"
      strokeOpacity="0.4"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M 48 64 C 28 50, 10 58, 8 74 C 24 84, 40 78, 48 64 Z"
      fill="#22C55E"
      stroke="#14532D"
      strokeWidth="1.4"
    />
    <path
      d="M 45 65 Q 28 67 12 73"
      stroke="#DCFCE7"
      strokeOpacity="0.4"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const ServiceVideoModal: React.FC<ServiceVideoModalProps> = ({
  service,
  onClose,
  theme = 'default',
}) => {
  useEffect(() => {
    if (!service?.videoUrl) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('crivorra:video-play', { detail: null }));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service?.videoUrl) return null;

  const isTreeTheme = theme === 'tree';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-md ${
        isTreeTheme
          ? 'bg-[#04180E]/85 p-5 sm:p-10'
          : 'bg-[#0A0F1D]/85 p-3 sm:p-6'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-video-title"
        data-lenis-prevent="true"
        className={`relative w-full ${
          isTreeTheme ? 'max-w-[620px]' : 'max-w-4xl'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Botanical Leaves & Vines Surrounding the Frame (Tree Theme Only) */}
        {isTreeTheme && (
          <>
            {/* Top-left leaves */}
            <CornerLeafCluster className="absolute -top-5 -left-4 sm:-top-7 sm:-left-7 w-20 sm:w-28 h-auto z-30 drop-shadow-lg" />
            {/* Top-right leaves */}
            <CornerLeafCluster className="absolute -top-5 -right-4 sm:-top-7 sm:-right-7 w-20 sm:w-28 h-auto z-30 -scale-x-100 drop-shadow-lg" />
            {/* Bottom-left leaves */}
            <CornerLeafCluster className="absolute -bottom-5 -left-4 sm:-bottom-7 sm:-left-7 w-20 sm:w-28 h-auto z-30 -scale-y-100 drop-shadow-lg" />
            {/* Bottom-right leaves */}
            <CornerLeafCluster className="absolute -bottom-5 -right-4 sm:-bottom-7 sm:-right-7 w-20 sm:w-28 h-auto z-30 scale-x-[-1] scale-y-[-1] drop-shadow-lg" />

            {/* Side creeping vine sprigs */}
            <SideLeafSprig className="hidden sm:block absolute top-1/2 -translate-y-1/2 -left-10 w-12 h-auto z-30 drop-shadow-md" />
            <SideLeafSprig className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-10 w-12 h-auto z-30 -scale-x-100 drop-shadow-md" />
          </>
        )}

        <div
          className={`overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl ${
            isTreeTheme
              ? 'border-[3px] border-[#6B4226] ring-2 ring-emerald-500/40 bg-[#052E16] shadow-[0_25px_70px_-10px_rgba(16,185,129,0.35)]'
              : 'border border-slate-700 bg-slate-950'
          }`}
        >
          {/* Modal Header */}
          <div
            className={`relative z-20 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 ${
              isTreeTheme
                ? 'border-b border-emerald-700/60 bg-gradient-to-r from-[#052E16] via-[#064E3B] to-[#052E16]'
                : 'border-b border-slate-800 bg-slate-900'
            }`}
          >
            <div
              className={`flex min-w-0 items-center gap-3 ${
                isTreeTheme ? 'pl-5 sm:pl-7' : ''
              }`}
            >
              <span
                className={`flex h-7 w-8 shrink-0 items-center justify-center font-mono-code text-xs font-bold text-white ${
                  isTreeTheme
                    ? 'rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm bg-gradient-to-br from-[#22C55E] to-[#15803D] shadow-sm shadow-emerald-500/30'
                    : 'rounded-md bg-[#0066FF]'
                }`}
              >
                {service.number}
              </span>
              <h3
                id="service-video-title"
                className={`truncate text-white ${
                  isTreeTheme
                    ? 'font-cursive text-xl sm:text-[26px] font-bold tracking-wide drop-shadow-xs'
                    : 'font-display text-sm font-bold sm:text-base'
                }`}
              >
                {service.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={`relative z-40 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                isTreeTheme
                  ? 'mr-3 sm:mr-4 bg-emerald-900/80 border border-emerald-500/40 text-emerald-100 hover:bg-emerald-700 hover:text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-red-500/20 hover:text-white'
              }`}
              aria-label="Close video"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Video Frame Viewport */}
          <div
            className={`aspect-video w-full ${
              isTreeTheme
                ? 'bg-[radial-gradient(ellipse_at_center,_#0B3B24_0%,_#051D12_62%,_#020D08_100%)]'
                : 'bg-black'
            }`}
          >
            {service.videoUrl.includes('youtube.com/embed/') ? (
              <iframe
                key={service.id}
                src={service.videoUrl}
                title={service.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <video
                key={service.id}
                src={service.videoUrl}
                controls
                autoPlay
                playsInline
                className={`h-full w-full object-contain ${
                  isTreeTheme ? 'bg-transparent' : 'bg-black'
                }`}
                onPlay={(event) => {
                  window.dispatchEvent(
                    new CustomEvent('crivorra:video-play', {
                      detail: event.currentTarget,
                    }),
                  );
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
