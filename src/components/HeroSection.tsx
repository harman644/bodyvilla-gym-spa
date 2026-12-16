import {ArrowDownRight} from 'lucide-react';
import {CLUB_INFO, IMAGES} from '../data/bodyvilla';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-10 overflow-hidden bg-[#0A0B0F]"
    >
      {/* Full-bleed architectural gym backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroClub}
          alt="BODYVILLA GYM & SPA main dark obsidian and warm bronze strength training hall"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0F]/82 via-[#0A0B0F]/55 to-[#0A0B0F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0F]/88 via-[#0A0B0F]/45 to-transparent" />
      </div>

      {/* Main editorial centerpiece */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-10 flex-1 flex flex-col justify-center py-12 sm:py-16">
        <div className="max-w-4xl space-y-6 animate-fade-up">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm tracking-[0.26em] uppercase text-[#E7B980] font-display">
            <span>Moga, Punjab</span>
            <span aria-hidden="true" className="text-[#D48C46]/70">·</span>
            <span>Unisex Fitness &amp; Spa Club</span>
            <span aria-hidden="true" className="text-[#D48C46]/70">·</span>
            <span className="tabular-nums">Est. {CLUB_INFO.established}</span>
          </div>

          <h1
            className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.03]"
            style={{
              fontSize: 'clamp(2.35rem, 5vw, 4.65rem)',
              textWrap: 'balance',
            }}
          >
            ELEVATE YOUR FITNESS.
            <span className="block text-[#E7B980] mt-1">
              TRANSFORM YOUR LIFESTYLE.
            </span>
          </h1>

          <p className="font-body text-lg sm:text-xl lg:text-[22px] text-[#DED8CD] max-w-2xl leading-[1.6] tracking-[0.01em]">
            “Where Strength Meets Luxury. Experience a complete fitness and wellness
            destination designed to bring out your best.”
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <a
              href="#facilities"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F5F2EC] focus-visible:outline-offset-2"
            >
              <span>EXPLORE OUR FACILITIES</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#membership"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-[#D48C46]/55 bg-[#0A0B0F]/55 hover:bg-[#D48C46]/15 hover:border-[#E7B980] text-[#F5F2EC] font-display text-sm font-medium tracking-[0.2em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D48C46] focus-visible:outline-offset-2"
            >
              BECOME A MEMBER
            </a>
          </div>
        </div>
      </div>

      {/* Anchored 4-column editorial club strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-white/12 bg-[#0E1016]/75 backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          <div className="px-5 py-4 sm:py-5">
            <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
              Heritage
            </p>
            <p className="font-display text-lg sm:text-xl text-[#F5F2EC] mt-1 tabular-nums">
              Established ~2018
            </p>
          </div>
          <div className="px-5 py-4 sm:py-5">
            <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
              Google Reputation
            </p>
            <p className="font-display text-lg sm:text-xl text-[#E7B980] mt-1 tabular-nums">
              {CLUB_INFO.googleRating} / 5 · {CLUB_INFO.googleReviewCount} Reviews
            </p>
          </div>
          <div className="px-5 py-4 sm:py-5">
            <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
              Club Hours
            </p>
            <p className="font-display text-lg sm:text-xl text-[#F5F2EC] mt-1 tabular-nums">
              {CLUB_INFO.hours}
            </p>
          </div>
          <div className="px-5 py-4 sm:py-5">
            <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
              Location
            </p>
            <p className="font-display text-lg sm:text-xl text-[#F5F2EC] mt-1">
              Hardev Nagar, Moga
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
