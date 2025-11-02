'use client';

// cart totals and simple controls
export default function CartSummary({ cart, products, itemCount, totalPrice, onDecrement, onReset }) {
  const items = Object.keys(cart).map(function (id) {
    const p = products.find(function (x) { return x.id === id; });
    const qty = cart[id];
    return p ? { ...p, qty } : null;
  }).filter(Boolean);

  return (
    <div>
      <h2 className="font-semibold mb-3">Cart</h2>
      <div className="text-sm text-neutral-600 mb-2">Items: <strong>{itemCount}</strong></div>
      <div className="text-sm text-neutral-600 mb-4">Total: <strong>${totalPrice.toFixed(2)}</strong></div>

      {items.length === 0 ? (
        <p className="text-sm text-neutral-500">Your cart is empty.</p>
      ) : (
        <ul className="space-y-2 mb-4">
          {items.map(function (it) {
            return (
              <li key={it.id} className="flex items-center justify-between text-sm">
                <span>{it.name} × {it.qty}</span>
                <button
                  onClick={function () { onDecrement(it.id); }}
                  className="rounded-lg border px-2 py-1 hover:shadow"
                >
                  −1
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button onClick={onReset} className="rounded-xl border px-3 py-2 text-sm hover:shadow">
        Reset Cart
      </button>
    </div>
  );
}