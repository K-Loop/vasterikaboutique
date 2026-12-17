import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { InstagramIcon } from './SocialIcons';
import { INSTAGRAM_URL, instagramPosts } from '../data/products';
import { SectionHeading } from './FloralDecorations';

gsap.registerPlugin(ScrollTrigger);

export default function InstagramGallery() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current?.children || [],
        { scale: 0.94, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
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
    <section ref={sectionRef} className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading title="Follow Us on Instagram" />

      <div
        ref={gridRef}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5 sm:gap-4 items-stretch"
      >
        {instagramPosts.map((post) => (
          <motion.a
            key={post.id}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FCECE9] border border-[#F9DAD7]/80 shadow-sm"
          >
            <img
              src={post.image}
              alt={post.alt}
              className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-500 ease-out"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[#4A1023]/0 group-hover:bg-[#4A1023]/30 transition-colors flex items-center justify-center">
              <InstagramIcon className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.a>
        ))}

        {/* 7th Tile: @vastrika_boutique CTA Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="col-span-2 sm:col-span-3 lg:col-span-1 rounded-2xl bg-[#FCECE9] border border-[#F9DAD7] p-4 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm min-h-[140px]"
        >
          <InstagramIcon className="w-7 h-7 text-[#4A1023]" />
          <p className="text-xs font-medium text-[#4A1023] tracking-tight break-all">
            @vastrika_boutique
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#650D28] hover:bg-[#4A1023] text-[#FFF8F2] text-xs font-medium px-4 py-2 rounded-full shadow-xs transition-colors"
          >
            <span>Follow Us</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
