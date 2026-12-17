import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { formatINR, products } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.color.toLowerCase().includes(trimmed)
      )
    : products.slice(0, 4);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-50 bg-[#2B1218]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.25 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-2xl bg-[#FFFCF9] rounded-2xl shadow-2xl border border-[#F9DAD7] overflow-hidden"
          >
            <div className="p-4 border-b border-[#F9DAD7] flex items-center gap-3">
              <Search className="w-5 h-5 text-[#650D28] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sarees, kurtis, handbags, nightwear..."
                className="w-full bg-transparent text-sm sm:text-base text-[#2B1218] placeholder:text-[#9E7D85] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-full text-[#4A1023] hover:bg-[#F9DAD7]/50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 max-h-[65vh] overflow-y-auto">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7A5C64] mb-3">
                {trimmed ? `Results (${matches.length})` : 'Popular Boutique Picks'}
              </p>
              {matches.length === 0 ? (
                <p className="text-sm text-[#7A5C64] py-6 text-center">
                  No matching styles found for "{query}". Try "Saree", "Kurti", or "Burgundy".
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matches.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white hover:bg-[#FCECE9]/60 border border-[#F9DAD7]/60 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-16 rounded-lg object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#2B1218] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#7A5C64]">{product.categoryLabel}</p>
                        <p className="text-sm font-bold text-[#650D28] mt-0.5">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
