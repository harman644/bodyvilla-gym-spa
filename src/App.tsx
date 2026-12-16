import {useEffect, useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {AboutSection} from './components/AboutSection';
import {ContactMapSection} from './components/ContactMapSection';
import {FacilitiesSection} from './components/FacilitiesSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {MembershipSection} from './components/MembershipSection';
import {Navbar} from './components/Navbar';
import {ReviewsSection} from './components/ReviewsSection';
import {TrainersCommunitySection} from './components/TrainersCommunitySection';
import {buildWhatsAppUrl} from './data/bodyvilla';

export default function App() {
  const [selectedMembershipService, setSelectedMembershipService] = useState('Gym Membership');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleBookPersonalTraining = () => {
    setSelectedMembershipService('Personal Training');
    const membershipEl = document.getElementById('membership-enquiry-form');
    membershipEl?.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  return (
    <div className="min-h-screen bg-[#0A0B0F] text-[#F5F2EC] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm font-sans">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FacilitiesSection
          onSelectMembershipService={(serviceTitle) =>
            setSelectedMembershipService(serviceTitle)
          }
        />
        <TrainersCommunitySection onBookPersonalTraining={handleBookPersonalTraining} />
        <GallerySection />
        <ReviewsSection />
        <MembershipSection preselectedService={selectedMembershipService} />
        <ContactMapSection />
      </main>

      <Footer />

      {/* Compact Floating WhatsApp Concierge Button */}
      <a
        href={buildWhatsAppUrl(
          'Hello BODYVILLA GYM & SPA, I would like to enquire about membership and club facilities.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BODYVILLA GYM & SPA on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 bg-[#12141B]/95 hover:bg-[#D48C46] text-[#F5F2EC] hover:text-[#0A0B0F] border border-[#D48C46]/55 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition-colors duration-200 font-display text-xs font-semibold tracking-[0.18em] uppercase"
      >
        <MessageCircle className="w-4 h-4 text-[#E7B980] shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Desk</span>
      </a>
    </div>
  );
}
