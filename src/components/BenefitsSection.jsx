import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gift, Headset, ShieldCheck, Truck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Truck, label: 'Pan India Shipping' },
  { icon: ShieldCheck, label: 'Secure Payments' },
  { icon: Headset, label: 'Easy Returns' },
  { icon: Gift, label: 'Exclusive Offers' },
];

export default function BenefitsSection() {
  const stripRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stripRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div
        ref={stripRef}
        className="rounded-2xl bg-[#FCECE9] border border-[#F9DAD7] py-5 sm:py-6 px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#650D28]/15"
      >
        {benefits.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-3 px-2">
            <Icon className="w-7 h-7 text-[#650D28] stroke-[1.6] shrink-0" />
            <span className="font-sans-clean text-xs sm:text-sm font-medium text-[#3B2027]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
