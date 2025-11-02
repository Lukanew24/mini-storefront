'use client';

import { useEffect, useState } from 'react';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import CartSummary from './CartSummary';
import StatusMessage from './StatusMessage';

// Catalog holds filters cart and product data
export default function Catalog() {
  // data
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorText, setErrorText] = useState('');

  // filters
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPriceText, setMaxPriceText] = useState(''); // empty means no limit

  // cart: { productId: quantity }
  const [cart, setCart] = useState({});

  // load products
  useEffect(function () {
    let active = true;

    async function load() {
      try {
        setIsLoading(true);
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        if (active) setProducts(data);
      } catch (err) {
        if (active) setErrorText(err.message || 'Unknown error');
      } finally {
        if (active) setIsLoading(false);
      }
    }

    load();
    return function () { active = false; };
  }, []);

  // stock countdown (simulated)
  useEffect(function () {
    const id = setInterval(function () {
      setProducts(function (prev) {
        return prev.map(function (p) {
          if (p.stock === 0) return p;
          const change = Math.random() < 0.2; // 20% chance
          return change ? { ...p, stock: p.stock - 1 } : p;
        });
      });
    }, 6000);

    return function () { clearInterval(id); };
  }, []);

  // categories for the dropdown
  const categories = (function () {
    const set = new Set();
    products.forEach(function (p) { set.add(p.category); });
    return ['All', ...Array.from(set)];
  })();

  // apply filters
  const filteredProducts = (function () {
    const limit = maxPriceText === '' ? null : Number(maxPriceText);
    return products.filter(function (p) {
      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchPrice = limit === null || p.price <= limit;
      return matchCategory && matchPrice;
    });
  })();

  // add item to cart
  function handleAddToCart(product) {
    setCart(function (prev) {
      const qty = prev[product.id] || 0;
      return { ...prev, [product.id]: qty + 1 };
    });
  }

  // decrement one item
  function handleDecrement(productId) {
    setCart(function (prev) {
      const qty = prev[productId] || 0;
      if (qty <= 1) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: qty - 1 };
    });
  }

  // clear cart
  function handleResetCart() {
    setCart({});
  }

  // totals
  const totals = (function () {
    let count = 0;
    let total = 0;
    Object.keys(cart).forEach(function (id) {
      const qty = cart[id];
      const item = products.find(function (p) { return p.id === id; });
      if (item) {
        count += qty;
        total += item.price * qty;
      }
    });
    return { itemCount: count, totalPrice: total };
  })();

  // conditional screens
  if (isLoading) return <StatusMessage status="loading" />;
  if (errorText) return <StatusMessage status="error" message={errorText} />;
  if (products.length === 0) return <StatusMessage status="empty" message="No products available." />;

  // layout
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* left: filters + cart */}
      <aside className="lg:col-span-1 space-y-6">
        <section className="rounded-2xl border bg-white p-4 shadow-sm">
          <h2 className="font-semibold mb-3">Filters</h2>
          <div className="space-y-4">
            <CategoryFilter
              categories={categories}
              value={selectedCategory}
              onChange={setSelectedCategory}
            />
            <PriceFilter
              value={maxPriceText}
              onChange={setMaxPriceText}
            />
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-4 shadow-sm">
          <CartSummary
            cart={cart}
            products={products}
            itemCount={totals.itemCount}
            totalPrice={totals.totalPrice}
            onDecrement={handleDecrement}
            onReset={handleResetCart}
          />
        </section>
      </aside>

      {/* right: products */}
      <section className="lg:col-span-3">
        {filteredProducts.length === 0 ? (
          <StatusMessage status="empty" message="No products match your filters." />
        ) : (
          <ProductList products={filteredProducts} onAdd={handleAddToCart} />
        )}
      </section>
    </div>
  );
}