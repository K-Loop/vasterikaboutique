import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight, Gem, IndianRupee, Star } from 'lucide-react';
import { HeroBotanicalLeft } from './FloralDecorations';

const heroSlides = [
  {
    script: 'Step into Elegance with',
    title: 'Vastrika Boutique',
    subtitle: 'Sarees | Kurtis | Handbags | Nightwear',
    ctaLabel: 'Shop Now',
    ctaTo: '/sarees',
    image: '/images/hero-saree.jpg',
    imageAlt: 'Indian model wearing an elegant burgundy silk saree with antique gold zari embroidery',
  },
  {
    script: 'Timeless Grace in Every Fold',
    title: 'Festive Silk Sarees',
    subtitle: 'Handpicked Zari & Banarasi Drapes',
    ctaLabel: 'Explore Sarees',
    ctaTo: '/sarees',
    image: '/images/hero-slide-2.jpg',
    imageAlt: 'Handpicked burgundy and gold Banarasi silk sarees at Vastrika Boutique',
  },
  {
    script: 'Effortless Everyday Charm',
    title: 'Embroidered Kurtis',
    subtitle: 'Breathable Cotton & Festive Silhouettes',
    ctaLabel: 'Shop Kurtis',
    ctaTo: '/kurtis',
    image: '/images/hero-slide-3.jpg',
    imageAlt: 'Indian model wearing an emerald green embroidered festive kurti',
  },
  {
    script: 'Luxury Meets Affordability',
    title: 'Curated Boutique Picks',
    subtitle: 'Pan India Shipping from Salem',
    ctaLabel: 'View Best Sellers',
    ctaTo: '/kurtis',
    image: '/images/hero-slide-4.jpg',
    imageAlt: 'Luxury quilted burgundy and blush handbags at Vastrika Boutique',
  },
];

const features = [
  { icon: Gem, label: 'Trendy' },
  { icon: IndianRupee, label: 'Affordable' },
  { icon: Star, label: 'Quality' },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current?.children || [],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        imageRef.current,
        { opacity: 0.85 },
        {
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [activeSlide]);

  const slide = heroSlides[activeSlide];

  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % heroSlides.length);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-gradient-to-r from-[#FCEAE8] via-[#FCE6E3] to-[#F5E7E0]"
    >
      <div className="relative max-w-[1440px] mx-auto min-h-[460px] sm:min-h-[520px] lg:min-h-[550px] flex flex-col lg:flex-row items-center">
        {/* Right-side model photography at natural proportion (no zoom/crop) */}
        <div
          ref={imageRef}
          className="relative lg:absolute lg:right-0 lg:top-0 lg:bottom-0 w-full lg:w-[64%] h-[340px] sm:h-[420px] lg:h-full order-2 lg:order-none overflow-hidden"
        >
          <img
            src={slide.image}
            alt={slide.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[78%_15%] lg:object-right-top"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 26%, black 94%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 26%, black 94%, transparent 100%)',
            }}
          />
        </div>

        {/* Left decorative botanical florals */}
        <div className="hidden sm:flex absolute left-0 bottom-0 top-0 z-10 pointer-events-none items-end">
          <HeroBotanicalLeft />
        </div>

        {/* Left side Hero Copy */}
        <div className="relative z-20 w-full lg:w-[50%] px-6 sm:px-12 lg:pl-20 lg:pr-6 py-10 sm:py-14 lg:py-16 flex flex-col items-center text-center order-1 lg:order-none">
          <div ref={textRef} className="flex flex-col items-center max-w-xl">
            <p className="font-script text-3xl sm:text-4xl md:text-[42px] text-[#7A3544] leading-tight">
              {slide.script}
            </p>

            <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-[56px] font-semibold text-[#4A1023] tracking-tight leading-[1.08] mt-1">
              {slide.title}
            </h1>

            {/* Decorative curved flourish with heart */}
            <div className="flex items-center justify-center gap-1.5 my-2.5 text-[#7A3544]" aria-hidden="true">
              <svg viewBox="0 0 220 18" className="w-44 sm:w-56 h-4" fill="none">
                <path
                  d="M4 13 C65 2, 145 2, 212 11"
                  stroke="#7A3544"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-base leading-none">♡</span>
            </div>

            <p className="font-sans-clean text-sm sm:text-base font-medium text-[#3B2027] tracking-wide mt-1">
              {slide.subtitle}
            </p>

            {/* Three Feature Icons: Trendy, Affordable, Quality */}
            <div className="flex items-center justify-center gap-7 sm:gap-10 mt-6 mb-7">
              {features.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="w-11 h-11 rounded-full border-[1.5px] border-[#4A1023]/75 bg-[#FFF8F2]/75 flex items-center justify-center text-[#4A1023] shadow-xs">
                    <Icon className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <span className="text-xs sm:text-[13px] font-medium text-[#3B2027]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Burgundy Pill CTA */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to={slide.ctaTo}
                className="inline-flex items-center gap-2.5 bg-[#4A1023] hover:bg-[#650D28] text-[#FFF8F2] font-medium text-sm sm:text-[15px] px-7 py-3 rounded-full shadow-[0_8px_20px_rgba(74,16,35,0.28)] transition-colors"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Carousel Prev / Next Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#4A1023] items-center justify-center shadow-md transition cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#4A1023] items-center justify-center shadow-md transition cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Pagination Dots */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeSlide ? 'w-5 bg-[#4A1023]' : 'w-2 bg-[#4A1023]/30 hover:bg-[#4A1023]/55'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
