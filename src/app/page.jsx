import Catalog from './components/Catalog';

export default function Page() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Mini-Storefront — Korean BBQ</h1>
        <Catalog />
      </div>
    </main>
  );
}