'use client';

// simple select for category
export default function CategoryFilter({ categories, value, onChange }) {
  function handleChange(e) { onChange(e.target.value); }
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">Category</label>
      <select
        className="w-full rounded-xl border px-3 py-2"
        value={value}
        onChange={handleChange}
      >
        {categories.map(function (c) {
          return <option key={c} value={c}>{c}</option>;
        })}
      </select>
    </div>
  );
}