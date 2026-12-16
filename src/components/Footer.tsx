import {Instagram, MessageCircle, Phone} from 'lucide-react';
import {CLUB_INFO, FACILITIES_SERVICES, buildWhatsAppUrl} from '../data/bodyvilla';

const QUICK_NAV = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Facilities', href: '#facilities'},
  {label: 'Trainers', href: '#trainers'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Membership', href: '#membership'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  return (
    <footer className="bg-[#07080B] text-[#D5CFC4] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <img
                src={CLUB_INFO.logoPath}
                alt="BODYVILLA BV original emblem"
                className="w-12 h-12 rounded-full object-cover ring-1 ring-[#D48C46]/45"
              />
              <div>
                <p className="font-display text-xl font-semibold tracking-[0.22em] text-[#F5F2EC]">
                  BODYVILLA
                </p>
                <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#E7B980]">
                  GYM &amp; SPA · MOGA
                </p>
              </div>
            </a>

            <p className="font-display text-sm tracking-[0.18em] uppercase text-[#E7B980]">
              BODYVILLA — {CLUB_INFO.tagline}
            </p>

            <p className="font-body text-[15px] text-[#A8A298] leading-[1.7] max-w-sm">
              Established since ~{CLUB_INFO.established}, BODYVILLA GYM &amp; SPA unites
              modern strength architecture, certified personal training, yoga, group
              classes, and thermal spa recovery in the heart of Moga, Punjab.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={CLUB_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow BODYVILLA on Instagram"
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-[#D48C46] text-xs font-display tracking-[0.16em] uppercase text-[#F5F2EC] hover:text-[#E7B980] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{CLUB_INFO.instagramHandle}</span>
              </a>

              <a
                href={buildWhatsAppUrl('Hello BODYVILLA GYM & SPA, I have an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp BODYVILLA"
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-[#D48C46] text-xs font-display tracking-[0.16em] uppercase text-[#F5F2EC] hover:text-[#E7B980] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {QUICK_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-body text-[15px] text-[#C8C2B8] hover:text-[#E7B980] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
              Facilities &amp; Services
            </h3>
            <ul className="space-y-2.5">
              {FACILITIES_SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#facilities"
                    className="font-body text-[15px] text-[#C8C2B8] hover:text-[#E7B980] transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs tracking-[0.24em] uppercase text-[#D48C46]">
              Contact &amp; Hours
            </h3>
            <div className="space-y-3 font-body text-[15px] text-[#C8C2B8] leading-[1.6]">
              <p>{CLUB_INFO.address}</p>
              <p className="tabular-nums">
                <a
                  href={CLUB_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#E7B980] hover:text-[#F5F2EC] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CLUB_INFO.phoneDisplay}</span>
                </a>
              </p>
              <p className="tabular-nums text-[#A8A298]">
                Hours: {CLUB_INFO.hours}
              </p>
              <p>
                <a
                  href={CLUB_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C8C2B8] hover:text-[#E7B980] transition-colors"
                >
                  {CLUB_INFO.websiteDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-sm text-[#7D786F]">
          <p>© {new Date().getFullYear()} {CLUB_INFO.name}. All rights reserved.</p>
          <p className="font-display text-xs tracking-[0.2em] uppercase text-[#A8A298]">
            Moga, Punjab · India
          </p>
        </div>
      </div>
    </footer>
  );
}
