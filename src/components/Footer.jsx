import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Package } from 'lucide-react';
import { InstagramIcon, ThreadsIcon } from './SocialIcons';
import { INSTAGRAM_URL, THREADS_URL, WHATSAPP_NUMBER, buildWhatsAppOrderUrl } from '../data/products';
import { FooterFloralAccent } from './FloralDecorations';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0.85, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#4A1023] text-[#FFF8F2] overflow-hidden mt-8"
    >
      {/* Subtle floral accents on left & right */}
      <FooterFloralAccent className="hidden md:block absolute left-0 bottom-0 w-44 h-48 -scale-x-100 opacity-75" />
      <FooterFloralAccent className="hidden md:block absolute right-0 top-0 w-44 h-48 opacity-75" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 pb-10 border-b border-[#FFF8F2]/15">
          {/* Column 1: Logo + Tagline */}
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#C69A48] bg-[#3A0A19] shrink-0">
                <img
                  src="/images/logo.png"
                  alt="Vastrika Boutique"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-script text-4xl text-[#E9C679] leading-[0.9]">
                  Vastrika
                </span>
                <span className="text-[10px] tracking-[0.36em] text-[#F9DAD7] uppercase mt-1 pl-1">
                  BOUTIQUE
                </span>
              </div>
            </div>
            <p className="font-serif-luxury italic text-[#F9DAD7] text-sm mt-1">
              Elegance in Every Thread ♡
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-sans-clean text-sm font-semibold text-white tracking-wide mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#FFF8F2]/80">
              <li>
                <Link to="/" className="hover:text-[#F9DAD7] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/sarees" className="hover:text-[#F9DAD7] transition-colors">
                  Sarees
                </Link>
              </li>
              <li>
                <Link to="/kurtis" className="hover:text-[#F9DAD7] transition-colors">
                  Kurtis
                </Link>
              </li>
              <li>
                <Link to="/handbags" className="hover:text-[#F9DAD7] transition-colors">
                  Handbags
                </Link>
              </li>
              <li>
                <Link to="/nightwear" className="hover:text-[#F9DAD7] transition-colors">
                  Nightwear
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h3 className="font-sans-clean text-sm font-semibold text-white tracking-wide mb-3.5">
              Customer Support
            </h3>
            <ul className="space-y-2 text-sm text-[#FFF8F2]/80">
              <li>
                <Link to="/contact" className="hover:text-[#F9DAD7] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F9DAD7] transition-colors"
                >
                  DM on Instagram
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppOrderUrl([])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F9DAD7] transition-colors"
                >
                  WhatsApp: {WHATSAPP_NUMBER}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div>
            <h3 className="font-sans-clean text-sm font-semibold text-white tracking-wide mb-3.5">
              Stay Connected
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white text-[#4A1023] flex items-center justify-center hover:bg-[#F9DAD7] transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={THREADS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads"
                className="w-9 h-9 rounded-lg bg-white text-[#4A1023] flex items-center justify-center hover:bg-[#F9DAD7] transition-colors"
              >
                <ThreadsIcon className="w-5 h-5" />
              </a>
            </div>
            <a
              href={buildWhatsAppOrderUrl([])}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white hover:bg-[#FFF8F2] text-[#2B1218] px-4 py-2.5 rounded-full shadow-md transition-transform hover:scale-[1.02]"
            >
              <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 fill-white" />
              </span>
              <span className="flex flex-col text-left leading-tight">
                <span className="text-[11px] font-semibold text-[#2B1218]">WhatsApp</span>
                <span className="text-xs font-bold text-[#2B1218]">{WHATSAPP_NUMBER}</span>
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Location */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8F2]/80">
          <p>© 2026 Vastrika Boutique. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Salem</span>
            <span className="opacity-50">|</span>
            <Package className="w-3.5 h-3.5 text-[#E9C679]" />
            <span>Pan India Shipping</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
