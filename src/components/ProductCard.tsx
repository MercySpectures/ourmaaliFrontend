import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '../data/products';
import { Star, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, onAddToCart }) => {
  // Stable mock rating based on product ID characters to look realistic and dynamic
  const rating = useMemo(() => {
    const charSum = product.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const score = 4.5 + (charSum % 5) * 0.1; // Generates 4.5, 4.6, 4.7, 4.8, 4.9
    const count = 32 + (charSum % 18) * 12;   // Generates 32 to 248 reviews
    return { score: score.toFixed(1), count };
  }, [product.id]);

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="product-image-wrap" onClick={() => onViewDetails(product.id)}>
        <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
        {product.popular && <span className="product-badge">Best Seller</span>}
        <div className="product-card-actions">
          <button
            className="btn btn-primary"
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem', borderRadius: '4px' }}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product.id);
            }}
          >
            <Eye size={12} /> View Details
          </button>
        </div>
      </div>

      <div className="product-info">
        {/* Rating row */}
        <div className="product-rating-row">
          <div className="product-rating-stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={11}
                fill={i < Math.round(Number(rating.score)) ? '#FFA800' : 'none'}
                stroke={i < Math.round(Number(rating.score)) ? '#FFA800' : 'var(--text-muted)'}
              />
            ))}
          </div>
          <span>{rating.score} | ({rating.count} reviews)</span>
        </div>

        <span className="product-category">{product.categoryLabel}</span>
        <h3 className="product-name" onClick={() => onViewDetails(product.id)}>
          {product.name}
        </h3>
        <p className="product-pack">{product.packSize}</p>

        <div className="product-price-add-btn-row">
          <span className="product-price">₹{product.mrp}</span>
          <button
            className="product-add-action-btn flex-center"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            title="Add to Cart"
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};
