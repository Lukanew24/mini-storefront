'use client';

// number input for max price
export default function PriceFilter({ value, onChange }) {
  function handleChange(e) { onChange(e.target.value); }
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">Max Price ($)</label>
      <input
        type="number"
        min="0"
        placeholder="e.g. 20"
        className="w-full rounded-xl border px-3 py-2"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}