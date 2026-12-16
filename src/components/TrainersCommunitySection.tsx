import {ArrowUpRight, Calendar, Award, Users} from 'lucide-react';
import {
  COMMUNITY_EVENTS,
  IMAGES,
  TRAINER_ROLES,
  buildWhatsAppUrl,
} from '../data/bodyvilla';
import {Reveal} from './Reveal';

interface TrainersCommunitySectionProps {
  onBookPersonalTraining: () => void;
}

export function TrainersCommunitySection({
  onBookPersonalTraining,
}: TrainersCommunitySectionProps) {
  return (
    <section
      id="trainers"
      className="relative py-20 lg:py-28 bg-[#0A0B0F] border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-20">
        {/* Coaching Team & Personal Training Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <Reveal>
              <div className="space-y-4">
                <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                  Trainers &amp; Fitness Community
                </p>
                <h2
                  className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2rem, 3.3vw, 3.15rem)',
                    textWrap: 'balance',
                  }}
                >
                  GUIDANCE BUILT ON DISCIPLINE &amp; CARE
                </h2>
                <p className="font-body text-lg text-[#D5CFC4] leading-[1.7]">
                  At BodyVilla, coaching goes beyond counting repetitions. Our
                  experienced, approachable floor trainers and certified personal coaching
                  specialists focus on proper biomechanics, tailored assessments, and
                  consistent encouragement for every member.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="relative overflow-hidden border border-white/10 bg-[#12141B]">
                <img
                  src={IMAGES.personalTraining}
                  alt="BodyVilla personal trainer guiding barbell technique"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />
                <div className="p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-xs tracking-[0.22em] uppercase text-[#E7B980]">
                      Personal Training Consultation
                    </p>
                    <p className="font-body text-sm text-[#A8A298] mt-1">
                      Includes baseline movement assessment &amp; nutrition guidance.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onBookPersonalTraining}
                    className="px-5 py-2.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs font-semibold tracking-[0.18em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Assessment
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 4 Coaching Division Profiles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {TRAINER_ROLES.map((trainer, index) => (
              <Reveal
                key={trainer.id}
                delayMs={index * 60}
                className="bg-[#101218] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-display tracking-[0.2em] uppercase text-[#D48C46]">
                    <span className="tabular-nums">0{index + 1}</span>
                    <span>{trainer.experience}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F5F2EC] tracking-[0.03em]">
                      {trainer.name}
                    </h3>
                    <p className="font-display text-xs tracking-[0.16em] uppercase text-[#E7B980] mt-1">
                      {trainer.role}
                    </p>
                  </div>

                  <p className="font-body text-[15px] text-[#C8C2B8] leading-[1.65]">
                    {trainer.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                  <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#A8A298]">
                    {trainer.specialty}
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-body text-xs text-[#DED8CD]">
                    {trainer.focusAreas.map((area, areaIdx) => (
                      <span key={area} className="inline-flex items-center gap-2">
                        {areaIdx > 0 && (
                          <span aria-hidden="true" className="text-[#D48C46]">
                            ·
                          </span>
                        )}
                        <span>{area}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Special Events, Workshops, Achievements & Guest Appearances */}
        <Reveal delayMs={100}>
          <div className="border-t border-white/10 pt-16 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                  Community Culture
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium uppercase tracking-[0.04em] text-[#F5F2EC]">
                  EVENTS, WORKSHOPS, ACHIEVEMENTS &amp; GUEST APPEARANCES
                </h3>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello BODYVILLA GYM & SPA, I would like to know about upcoming workshops and community sessions.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E7B980] hover:text-[#F5F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Inquire About Upcoming Events</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COMMUNITY_EVENTS.map((ev, idx) => {
                const Icon = idx === 0 ? Calendar : idx === 2 ? Award : Users;
                return (
                  <div
                    key={ev.id}
                    className="p-6 bg-[#11131A] border border-white/10 hover:border-[#D48C46]/45 transition-colors duration-200 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[#D48C46]">
                        <span className="font-display text-xs tracking-[0.22em] uppercase">
                          {ev.category}
                        </span>
                        <Icon className="w-4 h-4 opacity-80" />
                      </div>
                      <h4 className="font-display text-xl font-medium text-[#F5F2EC] leading-snug">
                        {ev.title}
                      </h4>
                      <p className="font-body text-[15px] text-[#A8A298] leading-[1.6]">
                        {ev.description}
                      </p>
                    </div>
                    <p className="font-display text-xs tracking-[0.18em] uppercase text-[#E7B980] pt-3 border-t border-white/8">
                      {ev.scheduleNote}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
