'use client';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-8">
        <h1 className="text-5xl font-bold text-slate-900">Range Prototype</h1>
        <p className="text-xl text-slate-600 max-w-2xl">
          Welcome to your clickable prototype. Start building your concept here.
        </p>
        
        <div className="pt-8 space-x-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="px-6 py-3 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition">
            Learn More
          </button>
        </div>

        <div className="pt-12 text-sm text-slate-500">
          <p>Edit <code className="bg-slate-100 px-2 py-1 rounded">src/app/page.tsx</code> to get started</p>
        </div>
      </div>
    </main>
  );
}
