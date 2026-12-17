import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import BestSellers from '../components/BestSellers';
import BenefitsSection from '../components/BenefitsSection';
import InstagramGallery from '../components/InstagramGallery';

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <CategorySection />
      <BestSellers />
      <BenefitsSection />
      <InstagramGallery />
    </motion.main>
  );
}
