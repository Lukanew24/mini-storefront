'use client';

import ProductCard from './ProductCard';

// ProductList maps the product data into a list of cards
export default function ProductList({ products, onAdd }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {products.map(function (item) {
        return (
          <ProductCard
            key={item.id}
            product={item}
            onAdd={onAdd}
          />
        );
      })}
    </div>
  );
}