import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[65vh]"
    >
      <div className="mb-8">
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#4A1023]">
          Your Saved Wishlist
        </h1>
        <p className="text-sm text-[#7A5C64] mt-1">
          {wishlist.length} {wishlist.length === 1 ? 'style' : 'styles'} saved for later
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="rounded-2xl bg-[#FCECE9]/70 border border-[#F9DAD7] p-12 text-center">
          <div className="w-14 h-14 rounded-full bg-white text-[#650D28] flex items-center justify-center mx-auto mb-4 shadow-xs">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-serif-luxury text-2xl text-[#4A1023] font-semibold">
            No saved styles yet
          </h2>
          <p className="text-sm text-[#7A5C64] mt-1 max-w-md mx-auto">
            Tap the heart icon on any Saree, Kurti, Handbag, or Nightwear piece to save it here.
          </p>
          <Link
            to="/sarees"
            className="inline-block mt-6 bg-[#650D28] hover:bg-[#4A1023] text-white px-7 py-2.5 rounded-full text-sm font-medium transition-colors"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </motion.main>
  );
}
