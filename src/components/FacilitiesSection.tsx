import {useEffect, useState} from 'react';
import {ArrowRight, Check, X} from 'lucide-react';
import {
  CLUB_INFO,
  FACILITIES_SERVICES,
  type FacilityService,
  buildWhatsAppUrl,
} from '../data/bodyvilla';
import {Reveal} from './Reveal';

interface FacilitiesSectionProps {
  onSelectMembershipService: (serviceTitle: string) => void;
}

type FilterKey = 'all' | FacilityService['category'];

const FILTER_TABS: {key: FilterKey; label: string}[] = [
  {key: 'all', label: 'All Facilities'},
  {key: 'strength', label: 'Gym & Strength'},
  {key: 'personal', label: 'Personal Training'},
  {key: 'yoga', label: 'Yoga & Wellness'},
  {key: 'group', label: 'Group Classes'},
  {key: 'spa', label: 'Spa & Recovery'},
];

export function FacilitiesSection({onSelectMembershipService}: FacilitiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedService, setSelectedService] = useState<FacilityService | null>(null);

  const visibleServices =
    activeFilter === 'all'
      ? FACILITIES_SERVICES
      : FACILITIES_SERVICES.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    if (selectedService) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  const handleEnquireFromModal = (service: FacilityService) => {
    onSelectMembershipService(service.membershipOption);
    setSelectedService(null);
    const membershipEl = document.getElementById('membership');
    membershipEl?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section
      id="facilities"
      className="relative py-20 lg:py-28 bg-[#0E1016] border-b border-white/8"
    >
      {/* Anchor target for Fitness Programs navigation link */}
      <span id="programs" className="block -mt-20 pt-20 pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header + Segmented Filter */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
            <div className="max-w-2xl space-y-4">
              <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                Our Facilities &amp; Fitness Programs
              </p>
              <h2
                className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                CURATED DISCIPLINES FOR STRENGTH &amp; RENEWAL
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter facilities and programs"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141720] border border-white/10"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`px-3.5 py-2 font-display text-xs sm:text-sm tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#D48C46] text-[#0A0B0F] font-semibold'
                        : 'text-[#C8C2B8] hover:text-[#F5F2EC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Individual Editorial Service Showcases */}
        <div className="divide-y divide-white/10">
          {visibleServices.map((service, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <Reveal key={service.id} delayMs={60}>
                <article className="py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
                  {/* Photographic Showcase */}
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] overflow-hidden border border-white/10 bg-[#141720] group">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/75 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs tracking-[0.22em] uppercase font-display text-[#E7B980]">
                        <span className="tabular-nums">{service.index}. {service.subtitle}</span>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Content & Highlights */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-between py-1 ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-center gap-3 font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
                        <span className="tabular-nums">{service.index}</span>
                        <span aria-hidden="true">/</span>
                        <span>{service.subtitle}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-medium uppercase tracking-[0.04em] text-[#F5F2EC] leading-[1.12]">
                        {service.title}
                      </h3>

                      <p className="font-body text-lg text-[#D5CFC4] leading-[1.68]">
                        {service.description}
                      </p>

                      {/* Clean two-column checklist of included offerings */}
                      <ul className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-white/10">
                        {service.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 font-body text-[15px] text-[#C8C2B8] pt-1"
                          >
                            <Check className="w-4 h-4 text-[#D48C46] shrink-0 mt-1" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#D48C46]/60 hover:bg-[#D48C46] hover:text-[#0A0B0F] text-[#F5F2EC] font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>LEARN MORE</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEnquireFromModal(service)}
                        className="font-display text-xs sm:text-sm tracking-[0.18em] uppercase text-[#E7B980] hover:text-[#F5F2EC] underline underline-offset-4 decoration-[#D48C46]/50 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Enquire for {service.membershipOption}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Program / Facility Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="facility-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#06070A]/88 backdrop-blur-md"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#12141B] border border-[#D48C46]/35 overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-72 overflow-hidden">
              <img
                src={selectedService.image}
                alt={selectedService.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12141B] via-[#12141B]/35 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close details modal"
                className="absolute top-4 right-4 w-10 h-10 bg-[#0A0B0F]/80 border border-white/15 text-[#F5F2EC] hover:text-[#E7B980] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
                  {selectedService.index} · {selectedService.subtitle}
                </p>
                <h3
                  id="facility-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium uppercase tracking-[0.04em] text-[#F5F2EC]"
                >
                  {selectedService.title}
                </h3>
              </div>

              <p className="font-body text-lg text-[#D5CFC4] leading-[1.7]">
                {selectedService.extendedDescription}
              </p>

              <div className="border-t border-white/10 pt-5">
                <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298] mb-3">
                  Included in This Facility
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 font-body text-[15px] text-[#E5DFD5]">
                      <Check className="w-4 h-4 text-[#D48C46] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <p className="font-body text-sm text-[#A8A298]">
                  Club Hours: {CLUB_INFO.hours} · {CLUB_INFO.city}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello BODYVILLA GYM & SPA, I would like details about ${selectedService.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 border border-[#D48C46]/50 text-[#E7B980] hover:border-[#E7B980] font-display text-xs tracking-[0.18em] uppercase whitespace-nowrap"
                  >
                    WhatsApp Desk
                  </a>
                  <button
                    type="button"
                    onClick={() => handleEnquireFromModal(selectedService)}
                    className="px-6 py-2.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer whitespace-nowrap"
                  >
                    Request Membership Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
