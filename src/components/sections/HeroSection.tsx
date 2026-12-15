import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onOpenProjectPlanner: () => void;
}

const HERO_HEADLINE = 'YOUR DIGITAL GROWTH PARTNER';

function useTypewriter(
  phrase: string,
  {
    typeMs = 75,
    deleteMs = 38,
    holdMs = 2500,
    restartMs = 450,
  }: {
    typeMs?: number;
    deleteMs?: number;
    holdMs?: number;
    restartMs?: number;
  } = {},
): string {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(phrase);
      return;
    }

    let pauseTimer: number | undefined;
    const typingSpeed = isDeleting ? deleteMs : typeMs;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < phrase.length) {
          setDisplayText(phrase.substring(0, displayText.length + 1));
        } else {
          pauseTimer = window.setTimeout(() => setIsDeleting(true), holdMs);
        }
      } else if (displayText.length > 0) {
        setDisplayText(phrase.substring(0, displayText.length - 1));
      } else {
        pauseTimer = window.setTimeout(() => setIsDeleting(false), restartMs);
      }
    }, typingSpeed);

    return () => {
      window.clearTimeout(timer);
      if (pauseTimer !== undefined) {
        window.clearTimeout(pauseTimer);
      }
    };
  }, [displayText, isDeleting, phrase, typeMs, deleteMs, holdMs, restartMs]);

  return displayText;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenProjectPlanner }) => {
  const displayText = useTypewriter(HERO_HEADLINE);

  return (
    <section
      id="hero"
      className="relative py-10 sm:py-14 lg:min-h-screen lg:pt-28 lg:pb-12 overflow-hidden bg-[#FCFCFD] bg-grid-subtle flex flex-col justify-center"
    >
      {/* Abstract subtle background brand shapes */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-[#0066FF]/10 via-[#00D2FF]/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-[#7928CA]/8 via-[#FF0080]/5 to-transparent blur-3xl pointer-events-none" />

      {/* Subtle architectural decorative C curve in background */}
      <svg
        className="absolute right-10 top-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-[0.03] pointer-events-none select-none"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M 80 15 C 40 10, 10 35, 10 60 C 10 85, 45 95, 80 85"
          stroke="#0066FF"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center mt-0 sm:mt-2 lg:mt-4">
        {/* CENTER BRAND HEADING WITH DYNAMICALLY TYPED LINE */}
        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
          {/* Official Animated Crivorra Digitals GIF Logo + Dynamically Typed Line */}
          <div className="flex flex-col items-center justify-center">
            <h1 className="sr-only">CRIVORRA – Digital Growth Agency, AI Solutions &amp; Enterprise Technology</h1>
            <div className="flex justify-center items-center w-full px-2">
              <img
                src="/crivorra-digitals-hero-transparent.png"
                alt="CRIVORRA DIGITALS – Digital Growth Agency, AI Solutions & Enterprise Technology"
                className="h-36 sm:h-48 md:h-56 lg:h-64 xl:h-72 w-auto max-w-[75vw] sm:max-w-[340px] object-contain select-none transition-transform duration-300 hover:scale-[1.02]"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="mt-2 sm:mt-3 text-lg sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-display uppercase tracking-tight min-h-[1.3em]">
              <span className="crivorra-gradient-vibrant inline-block pb-1">
                {displayText}
              </span>
              <span className="inline-block w-[3px] sm:w-[4px] h-[0.9em] bg-[#0066FF] ml-2 align-baseline animate-pulse shadow-sm" />
            </div>
          </div>

          {/* Secondary Subtitle */}
          <p className="text-lg sm:text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto leading-snug">
            <span>
              We Sale &amp; Fulfill{' '}
              <span className="relative inline-block px-3 py-0.5 mx-0.5 rounded-xl bg-gradient-to-r from-[#0066FF]/12 via-[#7928CA]/15 to-[#FF0080]/12 border border-[#7928CA]/25 shadow-[0_4px_16px_-4px_rgba(0,102,255,0.2)]">
                <span className="crivorra-gradient-vibrant font-black tracking-tight">
                  Promises
                </span>
              </span>
              ,
            </span>
            <span className="block mt-1.5">to Optimise your Business!</span>
          </p>

          {/* Centered Animated CTA Button */}
          <div className="pt-1 flex justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              animate={{
                boxShadow: [
                  '0 10px 30px -10px rgba(0, 102, 255, 0.4)',
                  '0 10px 35px -5px rgba(121, 40, 202, 0.45)',
                  '0 10px 30px -10px rgba(0, 102, 255, 0.4)',
                ],
              }}
              transition={{
                boxShadow: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
              }}
              onClick={onOpenProjectPlanner}
              className="relative group overflow-hidden inline-flex items-center justify-center gap-2.5 sm:gap-3 px-6 py-3.5 sm:px-10 sm:py-4.5 rounded-full bg-gradient-to-r from-[#0066FF] via-[#7928CA] to-[#FF0080] text-white font-display font-extrabold text-sm sm:text-lg tracking-wide shadow-xl cursor-pointer select-none"
            >
              {/* Dynamic light shimmer sweep */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse shrink-0" />
              <span>Want to Grow Your Business</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform shrink-0" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
