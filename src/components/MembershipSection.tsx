import {useEffect, useRef, useState, type FormEvent} from 'react';
import {ArrowUpRight, Check, Copy, MessageCircle} from 'lucide-react';
import {
  CLUB_INFO,
  MEMBERSHIP_OPTIONS,
  buildWhatsAppUrl,
} from '../data/bodyvilla';
import {Reveal} from './Reveal';

interface MembershipSectionProps {
  preselectedService: string;
}

const VISIT_TIMES = [
  'Morning (5:30 AM – 10:00 AM)',
  'Midday (10:00 AM – 4:00 PM)',
  'Evening (4:00 PM – 9:00 PM)',
];

export function MembershipSection({preselectedService}: MembershipSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    preselectedService || MEMBERSHIP_OPTIONS[0].title
  );
  const [visitTime, setVisitTime] = useState(VISIT_TIMES[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  const handleSelectOption = (optionTitle: string) => {
    setService(optionTitle);
    setSubmittedUrl(null);
    setFormError(null);
    nameInputRef.current?.focus({preventScroll: true});
    const formEl = document.getElementById('membership-enquiry-form');
    formEl?.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanDigits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanDigits.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setFormError(null);
    const composedMessage = [
      'Hello BODYVILLA GYM & SPA,',
      'I would like membership details:',
      `• Full Name: ${trimmedName}`,
      `• Phone: ${phone.trim()}`,
      `• Interested Service: ${service}`,
      `• Preferred Visit Time: ${visitTime}`,
      message.trim() ? `• Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedText(composedMessage);
    setSubmittedUrl(buildWhatsAppUrl(composedMessage));
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="membership"
      className="relative py-20 lg:py-28 bg-[#0E1016] border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-4 max-w-2xl">
              <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D48C46]">
                Private Membership &amp; Packages
              </p>
              <h2
                className="font-display font-medium uppercase text-[#F5F2EC] tracking-[0.04em] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                TAILORED MEMBERSHIP ENQUIRIES
              </h2>
            </div>

            <p className="font-body text-base sm:text-lg text-[#A8A298] max-w-md leading-[1.6]">
              Membership plans are tailored to your training goals and duration. Select a
              discipline below to request current details directly via WhatsApp.
            </p>
          </div>
        </Reveal>

        {/* 5 Enquiry-Based Membership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEMBERSHIP_OPTIONS.map((tier, idx) => (
            <Reveal
              key={tier.id}
              delayMs={idx * 50}
              className="bg-[#11131A] border border-white/10 hover:border-[#D48C46]/45 transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-display tracking-[0.22em] uppercase text-[#D48C46]">
                  <span className="tabular-nums">0{idx + 1}</span>
                  <span>{tier.subtitle}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#F5F2EC] tracking-[0.03em]">
                  {tier.title}
                </h3>

                <p className="font-body text-[15px] text-[#C8C2B8] leading-[1.65]">
                  {tier.description}
                </p>

                <ul className="pt-4 border-t border-white/10 space-y-2">
                  {tier.includes.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 font-body text-sm text-[#DED8CD]"
                    >
                      <Check className="w-4 h-4 text-[#D48C46] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7">
                <button
                  type="button"
                  onClick={() => handleSelectOption(tier.title)}
                  className="w-full px-5 py-3 border border-[#D48C46]/55 hover:bg-[#D48C46] hover:text-[#0A0B0F] text-[#F5F2EC] font-display text-xs tracking-[0.18em] uppercase font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  CONTACT FOR MEMBERSHIP DETAILS
                </button>
              </div>
            </Reveal>
          ))}

          {/* Direct Concierge Card */}
          <Reveal
            delayMs={250}
            className="bg-[#151821] border border-[#D48C46]/35 p-7 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <p className="font-display text-xs tracking-[0.22em] uppercase text-[#E7B980]">
                Club Tour &amp; Consultation
              </p>
              <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#F5F2EC]">
                Visit BODYVILLA in Person
              </h3>
              <p className="font-body text-[15px] text-[#D5CFC4] leading-[1.65]">
                Experience our strength floor, yoga studio, and thermal spa sanctuary
                before committing. Speak directly with our front desk in Hardev Nagar,
                Moga.
              </p>
              <div className="pt-4 border-t border-white/10 space-y-1.5 font-body text-sm text-[#A8A298]">
                <p>Daily Hours: {CLUB_INFO.hours}</p>
                <p>Direct Line: {CLUB_INFO.phoneDisplay}</p>
              </div>
            </div>

            <div className="pt-7 flex flex-col gap-3">
              <a
                href={CLUB_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center px-5 py-3 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs font-semibold tracking-[0.18em] uppercase transition-colors"
              >
                CALL {CLUB_INFO.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Interactive WhatsApp Membership Enquiry Form */}
        <Reveal delayMs={80}>
          <div
            id="membership-enquiry-form"
            className="grid grid-cols-1 lg:grid-cols-12 border border-white/12 bg-[#11131A]"
          >
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between space-y-8 bg-[#13161F]">
              <div className="space-y-4">
                <p className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
                  Membership Enquiry Form
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium uppercase tracking-[0.04em] text-[#F5F2EC]">
                  REQUEST PRIVATE MEMBERSHIP DETAILS
                </h3>
                <p className="font-body text-base text-[#C8C2B8] leading-[1.7]">
                  Submit your preferred program and visit window. Your enquiry connects
                  directly to our official BodyVilla WhatsApp desk ({CLUB_INFO.phoneDisplay})
                  for prompt personal assistance.
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/10 font-body text-sm text-[#A8A298]">
                <p className="text-[#E7B980] font-display text-xs tracking-[0.2em] uppercase">
                  Club Desk Information
                </p>
                <p>{CLUB_INFO.address}</p>
                <p className="tabular-nums">Hours: {CLUB_INFO.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
              {submittedUrl ? (
                <div className="h-full flex flex-col justify-center space-y-6 py-4">
                  <div className="space-y-2">
                    <p className="font-display text-xs tracking-[0.24em] uppercase text-[#E7B980]">
                      Enquiry Ready
                    </p>
                    <h4 className="font-display text-2xl sm:text-3xl text-[#F5F2EC]">
                      Connect With Our WhatsApp Concierge
                    </h4>
                    <p className="font-body text-base text-[#C8C2B8]">
                      Your membership details for <strong className="text-[#F5F2EC]">{service}</strong> have been prepared. Click below to send directly on WhatsApp.
                    </p>
                  </div>

                  <pre className="p-4 bg-[#0A0B0F] border border-white/10 font-body text-sm text-[#D5CFC4] whitespace-pre-wrap leading-relaxed">
                    {submittedText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/15 hover:border-[#D48C46] text-[#F5F2EC] font-display text-xs tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copied ? 'Copied' : 'Copy Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="px-4 py-3.5 font-display text-xs tracking-[0.18em] uppercase text-[#A8A298] hover:text-[#F5F2EC] cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="member-full-name"
                        className="block font-display text-xs tracking-[0.2em] uppercase text-[#C8C2B8]"
                      >
                        Full Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="member-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC] placeholder:text-[#6E6A63]"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="member-phone"
                        className="block font-display text-xs tracking-[0.2em] uppercase text-[#C8C2B8]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="member-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC] placeholder:text-[#6E6A63] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="member-service"
                        className="block font-display text-xs tracking-[0.2em] uppercase text-[#C8C2B8]"
                      >
                        Interested Service
                      </label>
                      <select
                        id="member-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC]"
                      >
                        {MEMBERSHIP_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.title}>
                            {opt.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="member-visit-time"
                        className="block font-display text-xs tracking-[0.2em] uppercase text-[#C8C2B8]"
                      >
                        Preferred Visit Time
                      </label>
                      <select
                        id="member-visit-time"
                        value={visitTime}
                        onChange={(e) => setVisitTime(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC]"
                      >
                        {VISIT_TIMES.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="member-message"
                      className="block font-display text-xs tracking-[0.2em] uppercase text-[#C8C2B8]"
                    >
                      Message (Optional)
                    </label>
                    <textarea
                      id="member-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your fitness goals, preferred batch timing, or questions..."
                      className="w-full px-4 py-3 bg-[#0A0B0F] border border-white/15 focus:border-[#D48C46] focus:outline-none font-body text-base text-[#F5F2EC] placeholder:text-[#6E6A63]"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="font-body text-sm text-amber-300 border border-amber-400/35 bg-amber-950/35 px-4 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Prepare WhatsApp Enquiry</span>
                    </button>

                    <p className="font-body text-xs text-[#A8A298]">
                      Sends directly to {CLUB_INFO.phoneDisplay} via WhatsApp
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
