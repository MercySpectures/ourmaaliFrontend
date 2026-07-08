import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';

interface ShopProps {
  setSelectedProductId: (id: string | null) => void;
  setCurrentPage: (page: string) => void;
  onAddToCart: (product: Product) => void;
  initialCategory?: string;
}

export const Shop: React.FC<ShopProps> = ({
  setSelectedProductId,
  setCurrentPage,
  onAddToCart,
  initialCategory = 'all'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'sprays', label: 'Nutrition Sprays' },
    { id: 'protection', label: 'Plant Protection' },
    { id: 'growtab', label: 'GrowTab Tablets' },
    { id: 'plants', label: 'Indoor Plants' },
    { id: 'media', label: 'Growing Media' },
    { id: 'seeds', label: 'Vegetable Seeds' },
  ];

  // Filtering & sorting logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.mrp - b.mrp);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.mrp - a.mrp);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic banner content based on selected category
  const bannerContent = useMemo(() => {
    switch (selectedCategory) {
      case 'sprays':
        return { title: 'Nutrition Sprays', subtitle: 'Organic liquid formulas for lush, green foliage growth' };
      case 'protection':
        return { title: 'Plant Protection', subtitle: 'Natural neem-karanja shields against pests and disease' };
      case 'growtab':
        return { title: 'GrowTab Tablets', subtitle: 'Slow-release organic nutrition tablets for effortless feeding' };
      case 'plants':
        return { title: 'Indoor Plants', subtitle: 'Handpicked air-purifying foliage delivered fresh from our nursery' };
      case 'media':
        return { title: 'Soils & Growing Media', subtitle: 'Premium vermicompost, coco peat, and ready potting mixes' };
      case 'seeds':
        return { title: 'Vegetable Seeds', subtitle: 'Certified organic seed kits for your home kitchen garden' };
      default:
        return { title: 'The Plant Care Catalog', subtitle: 'Explore our premium range of organic soil mixes, natural nutrient sprays, and healthy foliage plants.' };
    }
  }, [selectedCategory]);

  return (
    <div className="section-padding" style={{ paddingTop: '2rem' }}>
      {/* Shop Banner */}
      <section className="shop-hero container" style={{ borderRadius: '24px', marginBottom: '3rem' }}>
        <h1>{bannerContent.title}</h1>
        <p>{bannerContent.subtitle}</p>
      </section>

      <div className="container">
        {/* Controls: Search, Filter Tabs, Sort */}
        <div className="shop-controls">
          <div className="shop-filters-row">
            {/* Category Tags */}
            <div className="filter-categories">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`filter-btn-${cat.id}`}
                  className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search & Sort Row */}
            <div className="shop-search-sort">
              <div className="search-box">
                <Search size={16} style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex-center" style={{ gap: '0.5rem' }}>
                <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)' }} />
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-asc">Name: A-Z</option>
                  <option value="name-desc">Name: Z-A</option>
                </select>
              </div>
            </div>
          </div>

          <div className="products-count">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </div>
        </div>

        {/* Product Grid */}
        <div className="shop-products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onViewDetails={handleProductClick}
                onAddToCart={onAddToCart}
              />
            ))
          ) : (
            <motion.div
              className="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h3>No products found</h3>
              <p style={{ marginTop: '0.5rem' }}>Try refining your search terms or clearing your category filters.</p>
              <button
                className="btn btn-secondary"
                style={{ marginTop: '1.5rem' }}
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setSortBy('featured');
                }}
              >
                Reset Catalog Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
