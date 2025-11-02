'use client';

// ProductCard shows each product with its info and add button
export default function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock === 0;

  function handleClick() {
    onAdd(product);
  }

  return (
    <div className="rounded-2xl border border-darkbrown bg-white p-5 shadow-sm flex flex-col text-darkbrown">
      <div className="text-xs text-darkbrown/70 mb-2">
        {product.category}
      </div>

      <h3 className="font-semibold text-lg leading-tight mb-1">
        {product.name}
      </h3>

      <div className="text-darkbrown/90 mb-4">
        ${product.price.toFixed(2)}
      </div>

      <div className="mt-auto flex items-center justify-between">
        <span className={`text-sm ${outOfStock ? 'text-red-700' : 'text-darkbrown'}`}>
          {outOfStock ? 'Out of stock' : product.stock + ' in stock'}
        </span>

        <button
          onClick={handleClick}
          disabled={outOfStock}
          className="inline-flex items-center rounded-xl bg-darkbrown text-sand px-3 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}