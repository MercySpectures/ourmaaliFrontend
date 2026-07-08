import React from 'react';
import { Leaf, Shield, Award, Sparkles, Sprout } from 'lucide-react';

export const Marquee: React.FC = () => {
  const items = [
    { text: '100% Organic Formulas', icon: <Leaf size={16} /> },
    { text: 'Indore Local Delivery', icon: <Sprout size={16} /> },
    { text: 'Chemical-Free Growth', icon: <Sparkles size={16} /> },
    { text: 'Eco-Friendly Packing', icon: <Shield size={16} /> },
    { text: 'Botanical Pest Defence', icon: <Award size={16} /> },
  ];

  // Repeat items to fill space and ensure smooth loop transition
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {repeatedItems.map((item, idx) => (
          <div className="marquee-item" key={idx}>
            {item.icon}
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
