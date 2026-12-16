import {useCallback, useEffect, useRef, useState, type FormEvent} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ArrowUpRight,
  Clock,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {CLUB_INFO, buildWhatsAppUrl} from '../data/bodyvilla';
import {Reveal} from './Reveal';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

function BodyVillaMapInner() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupState, setLookupState] = useState<'idle' | 'loading' | 'ready' | 'fallback'>('idle');

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{key: string; promise: Promise<void>} | null>(null);

  useEffect(() => {
    if (!placesLib) return;

    const queryKey = 'BODYVILLA GYM & SPA, Plot No. 25, Hardev Nagar, Moga, Punjab 142001';
    if (lastFetchedKeyRef.current === queryKey) return;

    let cancelled = false;

    const runLookup = async () => {
      if (inFlightRef.current && inFlightRef.current.key === queryKey) {
        await inFlightRef.current.promise;
        return;
      }

      setLookupState('loading');

      const promise = (async () => {
        try {
          const request = {
            textQuery: queryKey,
            fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
            region: 'IN',
            language: 'en',
            maxResultCount: 1,
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
          };

          // Attach required internal usage attribution
          const {places} = await placesLib.Place.searchByText(request);

          if (cancelled) return;
          lastFetchedKeyRef.current = queryKey;

          const first = places?.[0];
          if (first?.location) {
            const lat = first.location.lat();
            const lng = first.location.lng();
            setResolvedPlace({
              lat,
              lng,
              displayName: first.displayName || CLUB_INFO.name,
              formattedAddress: first.formattedAddress || CLUB_INFO.address,
              googleMapsURI: first.googleMapsURI ?? undefined,
            });
            setLookupState('ready');
          } else {
            setLookupState('fallback');
          }
        } catch (err: unknown) {
          if (cancelled) return;
          lastFetchedKeyRef.current = queryKey;
          const msg = err instanceof Error ? err.message : String(err);
          if (
            msg.includes('RESOURCE_EXHAUSTED') ||
            msg.includes('OVER_QUERY_LIMIT') ||
            msg.includes('429')
          ) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setLookupState('fallback');
        } finally {
          if (inFlightRef.current?.key === queryKey) {
            inFlightRef.current = null;
          }
        }
      })();

      inFlightRef.current = {key: queryKey, promise};
      await promise;
    };

    void runLookup();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  useEffect(() => {
    if (map && resolvedPlace) {
      map.panTo({lat: resolvedPlace.lat, lng: resolvedPlace.lng});
      map.setZoom(16);
    }
  }, [map, resolvedPlace]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      {resolvedPlace && (
        <>
          <AdvancedMarker
            ref={markerRef}
            position={{lat: resolvedPlace.lat, lng: resolvedPlace.lng}}
            title={resolvedPlace.displayName}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#D48C46"
              borderColor="#0A0B0F"
              glyphColor="#0A0B0F"
              scale={1.2}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow anchor={marker} maxWidth={260} onCloseClick={handleCloseInfo}>
              <div className="p-1.5 text-[#0A0B0F] space-y-1.5">
                <p className="font-semibold text-sm tracking-wide">
                  {resolvedPlace.displayName}
                </p>
                <p className="text-xs text-neutral-700 leading-snug">
                  {resolvedPlace.formattedAddress}
                </p>
                <a
                  href={resolvedPlace.googleMapsURI || CLUB_INFO.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-semibold text-[#9A581B] underline pt-0.5"
                >
                  Open in Google Maps →
                </a>
              </div>
            </InfoWindow>
          )}
        </>
      )}

      {lookupState === 'fallback' && (
        <div className="pointer-events-auto absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm bg-[#0A0B0F]/92 border border-[#D48C46]/40 p-4 backdrop-blur-md">
          <p className="font-display text-xs tracking-[0.2em] uppercase text-[#E7B980]">
            {CLUB_INFO.name}
          </p>
          <p className="font-body text-xs text-[#D5CFC4] mt-1">
            {CLUB_INFO.address}
          </p>
          <a
            href={CLUB_INFO.directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-2 font-display text-xs tracking-[0.16em] uppercase text-[#D48C46] hover:text-[#E7B980]"
          >
            <span>Get Directions</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </>
  );
}

export function ContactMapSection() {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactTopic, setContactTopic] = useState('General Club Enquiry');
  const [contactNotes, setContactNotes] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmittedUrl, setContactSubmittedUrl] = useState<string | null>(null);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (contactPhone.replace(/\D/g, '').length < 10) {
      setContactError('Please enter a valid 10-digit phone number.');
      return;
    }
    setContactError(null);

    const msg = [
      'Hello BODYVILLA GYM & SPA,',
      `Contact Form Enquiry (${contactTopic}):`,
      `• Name: ${contactName.trim()}`,
      `• Phone: ${contactPhone.trim()}`,
      contactNotes.trim() ? `• Message: ${contactNotes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setContactSubmittedUrl(buildWhatsAppUrl(msg));
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-[#0A0B0F] border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-4 max-w-2xl">
              <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                Location &amp; Concierge
              </p>
              <h2
                className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                VISIT BODYVILLA GYM &amp; SPA
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLUB_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello BODYVILLA GYM & SPA, I would like to connect with your front desk.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#D48C46]/55 hover:border-[#E7B980] text-[#F5F2EC] font-display text-xs sm:text-sm font-medium tracking-[0.18em] uppercase transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#E7B980]" />
                <span>WHATSAPP ENQUIRY</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Contact Details + Interactive Google Map Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Address, Hours, Click-to-Call & Contact Form */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="bg-[#11131A] border border-white/10 p-7 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#D48C46] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
                      Club Address
                    </p>
                    <p className="font-body text-base sm:text-lg text-[#F5F2EC] leading-relaxed">
                      {CLUB_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-white/10">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#D48C46] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
                        Direct Phone
                      </p>
                      <a
                        href={CLUB_INFO.phoneHref}
                        className="font-display text-lg text-[#E7B980] hover:text-[#F5F2EC] transition-colors tabular-nums block"
                      >
                        {CLUB_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#D48C46] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
                        Opening Hours
                      </p>
                      <p className="font-display text-lg text-[#F5F2EC] tabular-nums">
                        {CLUB_INFO.hours}
                      </p>
                      <p className="font-body text-xs text-[#A8A298]">
                        {CLUB_INFO.hoursNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-white/10">
                  <div className="flex items-start gap-3.5">
                    <Globe className="w-4 h-4 text-[#D48C46] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
                        Website
                      </p>
                      <a
                        href={CLUB_INFO.websiteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-base text-[#DED8CD] hover:text-[#E7B980] transition-colors"
                      >
                        {CLUB_INFO.websiteDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Instagram className="w-4 h-4 text-[#D48C46] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <p className="font-display text-xs tracking-[0.22em] uppercase text-[#A8A298]">
                        Instagram
                      </p>
                      <a
                        href={CLUB_INFO.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-base text-[#DED8CD] hover:text-[#E7B980] transition-colors"
                      >
                        {CLUB_INFO.instagramHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Quick Contact Form */}
            <Reveal delayMs={80}>
              <div className="bg-[#11131A] border border-white/10 p-7 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <p className="font-display text-xs tracking-[0.22em] uppercase text-[#D48C46]">
                    Direct Message
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#F5F2EC]">
                    Send a Club Enquiry
                  </h3>
                </div>

                {contactSubmittedUrl ? (
                  <div className="space-y-4 pt-2">
                    <p className="font-body text-base text-[#D5CFC4]">
                      Thank you, <span className="text-[#F5F2EC]">{contactName}</span>. Click below to send your enquiry directly to our club desk on WhatsApp.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={contactSubmittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs font-semibold tracking-[0.18em] uppercase"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open in WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setContactSubmittedUrl(null)}
                        className="font-display text-xs tracking-[0.18em] uppercase text-[#A8A298] hover:text-[#F5F2EC] cursor-pointer"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        aria-label="Your Name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your Name *"
                        className="w-full px-4 py-2.5 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC] placeholder:text-[#6E6A63]"
                      />
                      <input
                        type="tel"
                        aria-label="Phone Number"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="w-full px-4 py-2.5 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC] placeholder:text-[#6E6A63] tabular-nums"
                      />
                    </div>
                    <select
                      aria-label="Enquiry Topic"
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC]"
                    >
                      <option value="General Club Enquiry">General Club Enquiry</option>
                      <option value="Club Tour & Trial Visit">Club Tour &amp; Trial Visit</option>
                      <option value="Spa & Recovery Booking">Spa &amp; Recovery Booking</option>
                      <option value="Group & Kids Classes">Group &amp; Kids’ Classes</option>
                    </select>
                    <textarea
                      aria-label="Message"
                      rows={3}
                      value={contactNotes}
                      onChange={(e) => setContactNotes(e.target.value)}
                      placeholder="How can our concierge team assist you?"
                      className="w-full px-4 py-2.5 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC] placeholder:text-[#6E6A63]"
                    />

                    {contactError && (
                      <p role="alert" className="font-body text-sm text-amber-300">
                        {contactError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer"
                    >
                      SEND ENQUIRY
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right: Live Google Maps Platform Interactive Map */}
          <div className="lg:col-span-7 flex flex-col">
            <Reveal delayMs={100} className="h-full">
              <div className="relative w-full h-[420px] lg:h-full min-h-[480px] border border-white/12 bg-[#11131A] overflow-hidden">
                {MAPS_API_KEY ? (
                  <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
                    <GoogleMap
                      mapId="DEMO_MAP_ID"
                      defaultCenter={{lat: 20.5937, lng: 78.9629}}
                      defaultZoom={5}
                      gestureHandling="cooperative"
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{width: '100%', height: '100%'}}
                    >
                      <BodyVillaMapInner />
                    </GoogleMap>
                  </APIProvider>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                    <MapPin className="w-8 h-8 text-[#D48C46]" />
                    <div className="space-y-2 max-w-md">
                      <h3 className="font-display text-2xl text-[#F5F2EC]">
                        {CLUB_INFO.name}
                      </h3>
                      <p className="font-body text-base text-[#A8A298]">
                        {CLUB_INFO.address}
                      </p>
                    </div>
                    <a
                      href={CLUB_INFO.directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#D48C46] text-[#0A0B0F] font-display text-xs font-semibold tracking-[0.18em] uppercase"
                    >
                      <span>Open Google Maps Directions</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
