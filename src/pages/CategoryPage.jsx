import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { categories, products } from '../data/products';
import ProductCard from '../components/ProductCard';
import BenefitsSection from '../components/BenefitsSection';

export default function CategoryPage({ categoryId }) {
  const [sortBy, setSortBy] = useState('featured');
  const category = categories.find((c) => c.id === categoryId);

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => p.category === categoryId);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [categoryId, sortBy]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-[70vh]"
    >
      {/* Category Header Banner */}
      <section className="bg-gradient-to-r from-[#FCEAE8] via-[#FCECE9] to-[#FFF8F2] border-b border-[#F9DAD7]/70 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <nav className="text-xs text-[#7A5C64] mb-2 flex items-center gap-1.5">
              <Link to="/" className="hover:text-[#650D28]">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#4A1023] font-medium">{category?.name}</span>
            </nav>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#4A1023]">
              {category?.name} Collection
            </h1>
            <p className="text-sm sm:text-base text-[#5A3D45] mt-2 max-w-xl">
              {category?.description}
            </p>
          </div>

          <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-full border border-[#F9DAD7] shadow-xs">
            <SlidersHorizontal className="w-4 h-4 text-[#650D28]" />
            <label htmlFor="sort-select" className="text-xs font-medium text-[#5A3D45]">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs sm:text-sm font-medium text-[#4A1023] bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <BenefitsSection />
    </motion.main>
  );
}
