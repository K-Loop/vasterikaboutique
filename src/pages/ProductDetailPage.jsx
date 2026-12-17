import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Heart, MessageCircle, Minus, Plus, ShoppingCart, Truck } from 'lucide-react';
import { buildWhatsAppOrderUrl, formatINR, products } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImage(0);
    setQuantity(1);
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }
  }, [id, product]);

  if (!product) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif-luxury text-3xl text-[#4A1023] font-semibold">
          Product Not Found
        </h1>
        <p className="text-sm text-[#7A5C64] mt-2">
          The boutique piece you are looking for may have moved.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 bg-[#650D28] text-white px-6 py-2.5 rounded-full text-sm font-medium"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const singleItemForWhatsApp = [{ ...product, selectedSize, quantity }];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      {/* Breadcrumb */}
      <nav className="text-xs text-[#7A5C64] mb-6 flex items-center gap-1.5">
        <Link to="/" className="hover:text-[#650D28]">
          Home
        </Link>
        <span>/</span>
        <Link to={`/${product.category}`} className="hover:text-[#650D28]">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[#4A1023] font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Product Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] max-h-[600px] w-full rounded-2xl overflow-hidden bg-[#FCECE9] border border-[#F9DAD7] shadow-sm">
            <img
              src={gallery[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    idx === selectedImage
                      ? 'border-[#650D28] shadow-sm'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#C69A48] mb-2">
              {product.categoryLabel}
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#4A1023] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-2xl sm:text-3xl font-bold text-[#2B1218]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-base text-[#9E7D85] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="text-xs font-semibold bg-[#F9DAD7] text-[#650D28] px-2.5 py-0.5 rounded-full">
                    Save {formatINR(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#4B3238] leading-relaxed">
            {product.description}
          </p>

          {/* Fabric & Color */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#FCECE9]/70 border border-[#F9DAD7]">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#7A5C64]">Fabric</p>
              <p className="text-xs sm:text-sm font-medium text-[#2B1218] mt-0.5">
                {product.fabric}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#7A5C64]">Color</p>
              <p className="text-xs sm:text-sm font-medium text-[#2B1218] mt-0.5">
                {product.color}
              </p>
            </div>
          </div>

          {/* Size Selection */}
          {product.sizes?.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A1023] mb-2.5">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#650D28] text-white border-[#650D28]'
                        : 'bg-white text-[#3B2027] border-[#F9DAD7] hover:border-[#650D28]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Wishlist */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-full border border-[#F9DAD7] bg-white px-1 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-[#4A1023] hover:bg-[#FCECE9] rounded-full cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-2 text-[#4A1023] hover:bg-[#FCECE9] rounded-full cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => addToCart(product, quantity, selectedSize)}
              className="flex-1 min-w-[180px] py-3 px-6 rounded-full bg-[#650D28] hover:bg-[#4A1023] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </motion.button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="p-3 rounded-full border border-[#F9DAD7] bg-white hover:bg-[#FCECE9] text-[#650D28] transition-colors cursor-pointer"
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-[#650D28]' : ''}`} />
            </button>
          </div>

          {/* Direct WhatsApp Quick Order */}
          <a
            href={buildWhatsAppOrderUrl(singleItemForWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Buy Directly via WhatsApp</span>
          </a>

          {/* Highlights */}
          {product.highlights?.length > 0 && (
            <ul className="space-y-2 pt-2 border-t border-[#F9DAD7]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B3238]">
                  <Check className="w-4 h-4 text-[#650D28] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-sm text-[#4B3238]">
                <Truck className="w-4 h-4 text-[#650D28] shrink-0 mt-0.5" />
                <span>Pan India Shipping dispatched from Salem, Tamil Nadu</span>
              </li>
            </ul>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 pt-10 border-t border-[#F9DAD7]">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#4A1023] mb-6">
            You May Also Love
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </motion.main>
  );
}
