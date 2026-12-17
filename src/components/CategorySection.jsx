import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Moon, ShoppingBag, Sparkles, Shirt } from 'lucide-react';
import { categories } from '../data/products';
import { SectionHeading } from './FloralDecorations';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });

const categoryIcons = {
  sarees: Sparkles,
  kurtis: Shirt,
  handbags: ShoppingBag,
  nightwear: Moon,
};

export default function CategorySection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading title="Shop by Category" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((cat, idx) => {
          const Icon = categoryIcons[cat.id] || Sparkles;
          return (
            <motion.div
              key={cat.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <Link
                to={cat.slug}
                className="group block rounded-2xl overflow-hidden bg-white shadow-[0_6px_22px_rgba(74,16,35,0.06)] hover:shadow-[0_14px_30px_rgba(74,16,35,0.12)] border border-[#F9DAD7]/70 transition-shadow duration-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FCECE9]">
                  <img
                    src={cat.image}
                    alt={`${cat.name} collection at Vastrika Boutique`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="bg-[#F9DAD7]/85 group-hover:bg-[#F9DAD7] transition-colors px-4 py-3 flex items-center justify-center gap-2 text-[#4A1023]">
                  <Icon className="w-4 h-4 text-[#650D28] shrink-0" />
                  <span className="font-serif-luxury text-base sm:text-lg font-semibold tracking-wide">
                    {cat.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#650D28] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
