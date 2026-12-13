import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onInquireClick: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Collection', href: '#collection' },
  { label: 'Plantations', href: '#projects' },
  { label: 'Inquire', href: '#inquiry' },
];

export function Navbar({ onInquireClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handlePrimaryClick = () => {
    setMobileOpen(false);
    onInquireClick();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F7F5]/95 backdrop-blur-md border-b border-[#DCE2DC]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl md:text-[26px] font-semibold tracking-tight text-[#15231B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B2B]"
        >
          Kushwaha Nursery
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#4A5B50]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#15231B] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#1B3B2B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B2B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#F6F7F5] bg-[#1B3B2B] hover:bg-[#132B1F] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#15231B] hover:bg-[#E7ECE7] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B3B2B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE2DC] bg-[#F6F7F5] px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block py-3 text-[15px] font-medium text-[#15231B] border-b border-[#DCE2DC]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="w-full py-3 px-5 text-[14px] font-medium text-[#F6F7F5] bg-[#1B3B2B] hover:bg-[#132B1F] rounded-sm transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
