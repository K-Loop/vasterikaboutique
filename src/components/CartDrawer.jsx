import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppOrderUrl, formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#2B1218]/45 backdrop-blur-xs"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Shopping Bag"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#FFF8F2] shadow-2xl flex flex-col border-l border-[#F9DAD7]"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-[#FFFCF9] border-b border-[#F9DAD7] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#650D28]" />
                <h2 className="font-serif-luxury text-xl font-semibold text-[#4A1023]">
                  Your Boutique Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-2 rounded-full text-[#4A1023] hover:bg-[#F9DAD7]/50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#FCECE9] flex items-center justify-center text-[#650D28] mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-serif-luxury text-xl text-[#4A1023] font-semibold">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#7A5C64] mt-1 max-w-xs">
                    Explore our curated Sarees, Kurtis, Handbags, and Nightwear to add your favourites.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize}`}
                    className="flex gap-4 p-3 rounded-xl bg-white border border-[#F9DAD7]/70 shadow-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 rounded-lg object-cover object-top shrink-0 bg-[#FCECE9]"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#2B1218] line-clamp-1">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#9E7D85] hover:text-[#650D28] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#7A5C64] mt-0.5">{item.selectedSize}</p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-full border border-[#F9DAD7] bg-[#FFF8F2]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#4A1023] hover:bg-[#F9DAD7]/60 rounded-l-full cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-[#2B1218]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#4A1023] hover:bg-[#F9DAD7]/60 rounded-r-full cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#4A1023]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Actions */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#FFFCF9] border-t border-[#F9DAD7] space-y-4">
                <div className="flex items-center justify-between text-base">
                  <span className="font-medium text-[#5A3D45]">Subtotal</span>
                  <span className="font-bold text-xl text-[#4A1023]">{formatINR(cartTotal)}</span>
                </div>
                <p className="text-[11px] text-[#7A5C64]">
                  Direct WhatsApp ordering with our Salem boutique team. Pan India shipping available.
                </p>

                <a
                  href={buildWhatsAppOrderUrl(cart)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Order via WhatsApp (7010659779)</span>
                </a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-xs text-[#7A5C64] hover:text-[#650D28] underline cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
