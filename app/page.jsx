// app/page.jsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-slate-900 dark:text-slate-100">
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Handmade furniture with a personal touch
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Classic designs. Custom craftsmanship. Built by Dad for your home.
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              <Link href="/products" className="inline-block btn btn-primary">
                Browse Furniture
              </Link>
              <Link href="/custom-request" className="inline-block btn btn-outline">
                Make a Custom Request
              </Link>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Tagline: <em>“Classic design, crafted for your home.”</em>
            </p>

            {/* Optional utility CTAs (from the template) */}
            <div className="mt-8 flex gap-3">
              <a
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-white transition-colors md:w-[158px]"
                href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Deploy Now
              </a>

              <a
                className="flex h-12 items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Documentation
              </a>
            </div>
          </div>

          <div>
            <div className="h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
              <img
                src="/furniture-hero.jpg"
                alt="Furniture hero"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Optional: a short features/intro block */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm">
            <h4 className="font-semibold">Handcrafted</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Hand-finished furniture made with care from solid wood.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm">
            <h4 className="font-semibold">Custom Requests</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Tell us your dream design and we’ll quote and build it.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm">
            <h4 className="font-semibold">Local Delivery</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Fast, safe delivery — and installation on request.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
