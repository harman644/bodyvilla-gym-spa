import {useEffect, useState} from 'react';
import {Instagram, ArrowUpRight, X, Maximize2} from 'lucide-react';
import {CLUB_INFO, GALLERY_ITEMS, type GalleryItem} from '../data/bodyvilla';
import {Reveal} from './Reveal';

type GalleryCategory = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Interiors & Equipment',
  'Training & Classes',
  'Spa & Recovery',
  'Community & Events',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    if (lightboxItem) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxItem]);

  return (
    <section
      id="gallery"
      className="relative py-20 lg:py-28 bg-[#0E1016] border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
            <div className="space-y-4 max-w-2xl">
              <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                Visual Gallery &amp; Instagram
              </p>
              <h2
                className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                INSIDE THE BODYVILLA SANCTUARY
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#141720] border border-white/10">
              {GALLERY_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 font-display text-xs sm:text-sm tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#D48C46] text-[#0A0B0F] font-semibold'
                        : 'text-[#C8C2B8] hover:text-[#F5F2EC]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {items.map((item) => {
            const colSpan =
              item.span === 'wide' && filter === 'All'
                ? 'lg:col-span-6'
                : item.span === 'standard' && filter === 'All'
                  ? 'lg:col-span-3 md:col-span-1'
                  : 'lg:col-span-4';

            return (
              <Reveal key={item.id} className={colSpan}>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative w-full h-72 sm:h-80 lg:h-[360px] overflow-hidden border border-white/10 bg-[#141720] text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D48C46]"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/92 via-[#0A0B0F]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-4 right-4 w-9 h-9 bg-[#0A0B0F]/70 border border-white/15 flex items-center justify-center text-[#F5F2EC] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 space-y-1">
                    <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#E7B980]">
                      {item.category}
                    </p>
                    <h3 className="font-display text-xl font-medium text-[#F5F2EC]">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-[#C8C2B8] line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Instagram Follow Us Editorial Bar */}
        <Reveal delayMs={80}>
          <div className="p-7 sm:p-10 bg-[#12141B] border border-[#D48C46]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div className="w-12 h-12 border border-[#D48C46]/50 flex items-center justify-center text-[#E7B980] shrink-0">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
                  Official Instagram Community · {CLUB_INFO.instagramHandle}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F2EC]">
                  DAILY TRAINING, TRANSFORMATIONS &amp; CLUB EVENTS
                </h3>
              </div>
            </div>

            <a
              href={CLUB_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <span>FOLLOW US {CLUB_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#06070A]/92 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#12141B] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#0A0B0F]/85 border border-white/20 text-[#F5F2EC] hover:text-[#E7B980] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[72vh] object-cover"
            />
            <div className="p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-xs tracking-[0.22em] uppercase text-[#E7B980]">
                  {lightboxItem.category}
                </p>
                <h4 className="font-display text-2xl text-[#F5F2EC] mt-0.5">
                  {lightboxItem.title}
                </h4>
                <p className="font-body text-base text-[#A8A298] mt-1">
                  {lightboxItem.caption}
                </p>
              </div>
              <a
                href={CLUB_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs tracking-[0.2em] uppercase text-[#D48C46] hover:text-[#E7B980] whitespace-nowrap shrink-0"
              >
                View on {CLUB_INFO.instagramHandle} →
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
