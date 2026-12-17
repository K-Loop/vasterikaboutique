import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gem, HeartHandshake, Sparkles, Truck } from 'lucide-react';
import BenefitsSection from '../components/BenefitsSection';

export default function AboutPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[70vh]"
    >
      <section className="bg-gradient-to-r from-[#FCEAE8] via-[#FCECE9] to-[#FFF8F2] border-b border-[#F9DAD7]/70 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-script text-4xl text-[#7A3544]">Our Story</p>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#4A1023] mt-1">
            Elegance in Every Thread ♡
          </h1>
          <p className="text-sm sm:text-base text-[#5A3D45] mt-4 max-w-2xl mx-auto leading-relaxed">
            Rooted in Salem, Tamil Nadu, <strong>Vastrika Boutique</strong> curates timeless Indian
            Sarees, embroidered Kurtis, structured Handbags, and breathable cotton Nightwear —
            crafted to bring luxury, femininity, and everyday affordability to wardrobes across India.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="rounded-2xl overflow-hidden shadow-md border border-[#F9DAD7] aspect-[4/3]">
          <img
            src="/images/cat-sarees.jpg"
            alt="Handpicked Banarasi and silk sarees at Vastrika Boutique"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-5">
          <h2 className="font-serif-luxury text-3xl font-semibold text-[#4A1023]">
            Thoughtfully Curated for Modern Indian Women
          </h2>
          <p className="text-sm sm:text-base text-[#4B3238] leading-relaxed">
            Every piece in our boutique is personally selected for fabric comfort, fine zari or
            threadwork, and flattering silhouettes. Whether you are dressing for a festive wedding,
            an office day, or a restful evening at home, Vastrika promises boutique quality without
            the boutique markup.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-white border border-[#F9DAD7]">
              <Gem className="w-5 h-5 text-[#650D28] mb-2" />
              <p className="text-sm font-semibold text-[#4A1023]">Curated Quality</p>
              <p className="text-xs text-[#7A5C64] mt-0.5">Hand-checked fabrics & finishes</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#F9DAD7]">
              <Truck className="w-5 h-5 text-[#650D28] mb-2" />
              <p className="text-sm font-semibold text-[#4A1023]">Pan India Delivery</p>
              <p className="text-xs text-[#7A5C64] mt-0.5">Dispatched with care from Salem</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#F9DAD7]">
              <Sparkles className="w-5 h-5 text-[#650D28] mb-2" />
              <p className="text-sm font-semibold text-[#4A1023]">Trendy & Timeless</p>
              <p className="text-xs text-[#7A5C64] mt-0.5">Fresh festive & daily drops</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#F9DAD7]">
              <HeartHandshake className="w-5 h-5 text-[#650D28] mb-2" />
              <p className="text-sm font-semibold text-[#4A1023]">Personal Styling</p>
              <p className="text-xs text-[#7A5C64] mt-0.5">Direct WhatsApp assistance</p>
            </div>
          </div>
          <Link
            to="/sarees"
            className="inline-block mt-2 bg-[#650D28] hover:bg-[#4A1023] text-white px-7 py-3 rounded-full text-sm font-medium transition-colors"
          >
            Browse Collections
          </Link>
        </div>
      </section>

      <BenefitsSection />
    </motion.main>
  );
}
