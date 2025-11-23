import React from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products(){
  // group products by category
  const categories = products.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <main className="products-page">
      <h2>Our Plants</h2>
      {Object.keys(categories).map(cat => (
        <section key={cat} className="category">
          <h3>{cat}</h3>
          <div className="product-grid">
            {categories[cat].map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
