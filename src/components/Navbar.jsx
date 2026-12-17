import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Sarees', to: '/sarees' },
  { label: 'Kurtis', to: '/kurtis' },
  { label: 'Handbags', to: '/handbags' },
  { label: 'Nightwear', to: '/nightwear' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFCF9]/95 backdrop-blur-md shadow-[0_6px_24px_rgba(74,16,35,0.08)] border-b border-[#F9DAD7]/70'
          : 'bg-[#FFFCF9] border-b border-[#F9DAD7]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Original Logo + Brand Script */}
        <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="Vastrika Boutique Home">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-[#C69A48]/80 shadow-sm shrink-0 bg-[#4A1023]">
            <img
              src="/images/logo.png"
              alt="Vastrika Boutique Logo"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-script text-[30px] sm:text-[36px] text-[#3A0A19] leading-[0.9] tracking-wide">
              Vastrika
            </span>
            <span className="text-[9px] sm:text-[10px] font-sans-clean tracking-[0.38em] text-[#650D28] uppercase mt-1 pl-2 font-medium">
              BOUTIQUE
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1.5 text-[14px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#650D28] font-semibold' : 'text-[#3B2027] hover:text-[#650D28]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#650D28] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search, Account/Wishlist, Cart, Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search boutique products"
            className="p-2 rounded-full text-[#3B2027] hover:text-[#650D28] hover:bg-[#F9DAD7]/40 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5 stroke-[1.75]" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative p-2 rounded-full text-[#3B2027] hover:text-[#650D28] hover:bg-[#F9DAD7]/40 transition-colors hidden sm:inline-flex"
          >
            <User className="w-5 h-5 stroke-[1.75]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#C69A48]" />
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative p-2 rounded-full text-[#3B2027] hover:text-[#650D28] hover:bg-[#F9DAD7]/40 transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#650D28] text-white text-[10px] font-semibold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2 rounded-full text-[#4A1023] hover:bg-[#F9DAD7]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#FFFCF9] border-t border-[#F9DAD7] overflow-hidden"
          >
            <nav className="px-5 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F9DAD7]/60 text-[#650D28] font-semibold'
                        : 'text-[#3B2027] hover:bg-[#F9DAD7]/30'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/wishlist"
                className="px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#3B2027] hover:bg-[#F9DAD7]/30 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#650D28]" /> Saved Wishlist
                </span>
                <span className="text-xs bg-[#650D28] text-white px-2 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
