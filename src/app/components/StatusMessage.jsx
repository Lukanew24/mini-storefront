'use client';

// loading / error / empty messages
export default function StatusMessage({ status, message }) {
  if (status === 'loading') {
    return (
      <div className="rounded-2xl border bg-white p-6 text-center shadow-sm">
        Loading products…
      </div>
    );
  }
  if (status === 'error') {
    return (
      <div className="rounded-2xl border bg-red-50 p-6 text-center text-red-700 shadow-sm">
        {message || 'Something went wrong.'}
      </div>
    );
  }
  return (
    <div className="rounded-2xl border bg-white p-6 text-center shadow-sm">
      {message || 'Nothing to show.'}
    </div>
  );
}