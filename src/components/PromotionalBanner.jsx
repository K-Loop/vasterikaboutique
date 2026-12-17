import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function PromotionalBanner() {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FDE9E6] via-[#F9DAD7] to-[#F5C6C2] border border-[#F9DAD7] shadow-[0_6px_22px_rgba(74,16,35,0.07)] p-6 flex flex-col justify-between min-h-[320px] lg:min-h-full"
    >
      {/* Subtle floral line-art background */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute right-0 bottom-0 w-44 h-44 pointer-events-none opacity-45"
        aria-hidden="true"
      >
        <path
          d="M195 210 C150 175, 130 135, 155 75 C170 40, 200 28, 212 18"
          stroke="#7A3544"
          strokeWidth="1.3"
        />
        <path
          d="M150 140 C118 130, 102 146, 104 166 C125 168, 142 156, 150 140Z"
          stroke="#7A3544"
          strokeWidth="1.1"
          fill="#FFF8F2"
          fillOpacity="0.35"
        />
        <path
          d="M156 98 C126 86, 114 98, 118 118 C136 120, 148 110, 156 98Z"
          stroke="#7A3544"
          strokeWidth="1.1"
          fill="#FFF8F2"
          fillOpacity="0.35"
        />
        <circle cx="176" cy="48" r="14" stroke="#650D28" strokeWidth="1" strokeOpacity="0.4" />
      </svg>

      {/* Draped burgundy silk accent corner */}
      <div
        className="absolute -bottom-8 -right-8 w-44 h-28 rounded-tl-[80px] bg-gradient-to-tr from-[#4A1023] via-[#650D28] to-[#8C1D3F] opacity-90 shadow-inner pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-4 right-0 w-36 h-1 bg-[#C69A48]/70 -rotate-12 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mt-4">
        <p className="font-script text-[38px] sm:text-[42px] leading-[1.08] text-[#4A1023]">
          Fashion
          <br />
          that Feels like
          <br />
          You <span className="text-[#650D28]">♡</span>
        </p>

        <div className="mt-7">
          <Link
            to="/sarees"
            className="inline-flex items-center gap-2 bg-[#650D28] hover:bg-[#4A1023] text-[#FFF8F2] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-md transition-colors"
          >
            <span>Explore More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
