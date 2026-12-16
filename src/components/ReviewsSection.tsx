import {useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight, Star} from 'lucide-react';
import {CLUB_INFO, REPUTATION_PILLARS} from '../data/bodyvilla';
import {Reveal} from './Reveal';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = REPUTATION_PILLARS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REPUTATION_PILLARS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REPUTATION_PILLARS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="reviews"
      className="relative py-20 lg:py-28 bg-[#0A0B0F] border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Verified Google Reputation Scoreboard */}
            <div className="lg:col-span-5 space-y-6">
              <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                Reputation &amp; Standing
              </p>

              <h2
                className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.3vw, 3.15rem)',
                  textWrap: 'balance',
                }}
              >
                TRUSTED BY MOGA’S FITNESS COMMUNITY
              </h2>

              <div className="p-7 bg-[#11131A] border border-[#D48C46]/30 space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl sm:text-6xl font-semibold text-[#E7B980] tabular-nums">
                    {CLUB_INFO.googleRating}
                  </span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[#D48C46]" aria-label="4.9 out of 5 stars on Google">
                      {Array.from({length: 5}).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D48C46] text-[#D48C46]" />
                      ))}
                    </div>
                    <p className="font-display text-sm tracking-[0.14em] uppercase text-[#F5F2EC] tabular-nums">
                      Google Rating · {CLUB_INFO.googleReviewCount} Reviews
                    </p>
                  </div>
                </div>

                <p className="font-body text-[15px] text-[#A8A298] leading-[1.6]">
                  All member feedback and individual reviews are hosted publicly on Google
                  Maps so you can read authentic, unfiltered community experiences.
                </p>

                <a
                  href={CLUB_INFO.googleReviewsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase transition-colors whitespace-nowrap"
                >
                  <span>READ GOOGLE REVIEWS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Verified Reputation Highlights Carousel (zero fabricated testimonials) */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 lg:p-12 bg-[#11131A] border border-white/10 min-h-[340px] flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46] tabular-nums">
                      {current.index} · {current.pillar}
                    </span>
                    <span className="font-display text-xs tracking-[0.18em] uppercase text-[#A8A298] tabular-nums">
                      {activeIndex + 1} / {REPUTATION_PILLARS.length}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#F5F2EC] leading-snug">
                    {current.headline}
                  </h3>

                  <p className="font-body text-lg sm:text-xl text-[#D5CFC4] leading-[1.7]">
                    {current.summary}
                  </p>
                </div>

                <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-display text-xs tracking-[0.2em] uppercase text-[#E7B980] tabular-nums">
                    {current.metricLabel}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous highlight"
                      className="w-11 h-11 border border-white/15 hover:border-[#D48C46] text-[#F5F2EC] hover:text-[#E7B980] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next highlight"
                      className="w-11 h-11 border border-white/15 hover:border-[#D48C46] text-[#F5F2EC] hover:text-[#E7B980] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
