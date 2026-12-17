import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import { INSTAGRAM_URL, WHATSAPP_INTL, WHATSAPP_NUMBER } from '../data/products';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Vastrika Boutique! My name is ${name || 'a customer'}.\n\n${
      message || 'I would like to enquire about your boutique collection.'
    }`;
    window.open(`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]"
    >
      <div className="text-center mb-10">
        <p className="font-script text-4xl text-[#7A3544]">Get in Touch</p>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#4A1023] mt-1">
          Contact Vastrika Boutique
        </h1>
        <p className="text-sm text-[#7A5C64] mt-2">
          Have a sizing question or custom festive request? Reach our Salem boutique team directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Boutique Info */}
        <div className="rounded-2xl bg-[#FCECE9]/75 border border-[#F9DAD7] p-7 space-y-6">
          <h2 className="font-serif-luxury text-2xl font-semibold text-[#4A1023]">
            Boutique Support
          </h2>

          <div className="space-y-4 text-sm text-[#3B2027]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#650D28] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#4A1023]">Location</p>
                <p>Salem, Tamil Nadu — Pan India Shipping Available</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#650D28] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#4A1023]">WhatsApp Orders & Support</p>
                <a
                  href={`https://wa.me/${WHATSAPP_INTL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#650D28] font-medium hover:underline"
                >
                  +91 {WHATSAPP_NUMBER}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <InstagramIcon className="w-5 h-5 text-[#650D28] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#4A1023]">Instagram</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#650D28] font-medium hover:underline"
                >
                  @vastrika_boutique
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Direct WhatsApp Inquiry Form */}
        <form
          onSubmit={handleWhatsAppSubmit}
          className="rounded-2xl bg-white border border-[#F9DAD7] p-7 shadow-xs space-y-4"
        >
          <h2 className="font-serif-luxury text-2xl font-semibold text-[#4A1023]">
            Send a WhatsApp Enquiry
          </h2>
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-[#4A1023] mb-1.5">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-2.5 rounded-xl border border-[#F9DAD7] bg-[#FFF8F2] text-sm focus:outline-none focus:border-[#650D28]"
            />
          </div>
          <div>
            <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#4A1023] mb-1.5">
              Message / Product Enquiry
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about saree draping, kurti sizes, or bulk festive orders..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#F9DAD7] bg-[#FFF8F2] text-sm focus:outline-none focus:border-[#650D28]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Continue to WhatsApp</span>
          </button>
        </form>
      </div>
    </motion.main>
  );
}
