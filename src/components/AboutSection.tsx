import {ABOUT_PILLARS, CLUB_INFO, IMAGES} from '../data/bodyvilla';
import {Reveal} from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-[#0A0B0F] border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Split: Editorial Architecture Image */}
          <div className="lg:col-span-6 flex flex-col">
            <Reveal className="h-full">
              <div className="relative h-full min-h-[380px] lg:min-h-[620px] overflow-hidden border border-white/10 bg-[#12141B]">
                <img
                  src={IMAGES.aboutStudio}
                  alt="Spacious BodyVilla strength studio and Olympic platforms in Moga"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-xs tracking-[0.24em] uppercase text-[#E7B980]">
                      Unisex Club &amp; Thermal Spa
                    </p>
                    <p className="font-display text-xl sm:text-2xl text-[#F5F2EC] mt-1">
                      Hardev Nagar, Moga Road
                    </p>
                  </div>
                  <span className="font-display text-3xl text-[#D48C46]/80 tabular-nums">
                    ~2018
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Split: Editorial Narrative & 6 Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <Reveal delayMs={100}>
              <div className="space-y-5">
                <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                  About BodyVilla
                </p>

                <h2
                  className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2rem, 3.4vw, 3.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  MORE THAN FITNESS.
                  <span className="block text-[#E7B980]">A LIFESTYLE.</span>
                </h2>

                <p className="font-body text-lg text-[#D5CFC4] leading-[1.7] max-w-xl">
                  Established in Moga, Punjab since approximately {CLUB_INFO.established},{' '}
                  {CLUB_INFO.name} was envisioned as an international-caliber unisex
                  training and wellness sanctuary. Every detail — from our spacious
                  strength floor to our tranquil thermal spa — is crafted for members who
                  value discipline, refinement, and lasting well-being.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="space-y-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-xs tracking-[0.2em] text-[#D48C46] tabular-nums">
                        {pillar.index}.
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-[0.04em] text-[#F5F2EC]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="font-body text-[15px] text-[#A8A298] leading-[1.6]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
