import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="group bg-white rounded-2xl overflow-hidden border border-[#F9DAD7]/80 shadow-[0_6px_22px_rgba(74,16,35,0.06)] hover:shadow-[0_14px_30px_rgba(74,16,35,0.12)] transition-shadow duration-300 flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FCECE9]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
            decoding="async"
          />
        </Link>

        {/* Badge (New / Sale) */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide shadow-sm ${
              product.badge === 'New'
                ? 'bg-[#4A1023] text-[#FFF8F2]'
                : 'bg-[#C69A48] text-white'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center text-[#4A1023] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-[#650D28] text-[#650D28]' : 'text-[#4A1023]'
            }`}
          />
        </motion.button>
      </div>

      {/* Card Body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <Link
            to={`/product/${product.id}`}
            className="block font-sans-clean text-[13px] sm:text-sm font-medium text-[#2B1218] hover:text-[#650D28] transition-colors line-clamp-1 mb-1.5"
          >
            {product.name}
          </Link>
          <div className="flex items-baseline gap-2">
            <span className="font-sans-clean text-base sm:text-[17px] font-bold text-[#2B1218]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="font-sans-clean text-xs text-[#9E7D85] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => addToCart(product)}
          className="w-full py-2.5 px-4 rounded-full bg-[#650D28] hover:bg-[#4A1023] text-[#FFF8F2] text-xs sm:text-[13px] font-medium flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Add to Cart</span>
        </motion.button>
      </div>
    </motion.article>
  );
}
