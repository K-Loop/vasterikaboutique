import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import PromotionalBanner from './PromotionalBanner';
import { SectionHeading } from './FloralDecorations';

gsap.registerPlugin(ScrollTrigger);

export default function BestSellers() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current?.children || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.07,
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
    <section ref={sectionRef} className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading title="Our Best Sellers" />

      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch"
      >
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        <div className="col-span-2 md:col-span-3 lg:col-span-1 flex">
          <div className="w-full">
            <PromotionalBanner />
          </div>
        </div>
      </div>
    </section>
  );
}
