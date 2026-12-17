import { ShoppingBag, Truck } from 'lucide-react';
import { INSTAGRAM_URL, THREADS_URL } from '../data/products';
import { useStore } from '../context/StoreContext';
import { InstagramIcon, ThreadsIcon } from './SocialIcons';

export default function AnnouncementBar() {
  const { setIsCartOpen } = useStore();

  return (
    <div className="bg-[#4A1023] text-[#FFF8F2] text-xs sm:text-[13px] py-2 px-4 border-b border-[#650D28]/60 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="hidden sm:block w-16" aria-hidden="true" />
        <p className="flex items-center justify-center gap-2 font-sans-clean tracking-wide text-center mx-auto">
          <Truck className="w-3.5 h-3.5 text-[#F9DAD7] shrink-0" />
          <span>
            Pan India Shipping <span className="opacity-60 mx-1">|</span> Shop Your Favourite Styles Anywhere{' '}
            <span className="text-[#F9DAD7]" aria-hidden="true">♥</span>
          </span>
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vastrika Boutique on Instagram"
            className="text-[#FFF8F2]/85 hover:text-[#F9DAD7] transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={THREADS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vastrika Boutique on Threads"
            className="text-[#FFF8F2]/85 hover:text-[#F9DAD7] transition-colors"
          >
            <ThreadsIcon className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className="text-[#FFF8F2]/85 hover:text-[#F9DAD7] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
