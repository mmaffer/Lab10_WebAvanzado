import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-black text-white mb-2">
          Next.js <span className="text-green-400">SSG / ISR / CSR</span>
        </h1>
        <p className="text-gray-500 mb-12 text-sm">
          Laboratorio de rendering strategies con Next.js App Router
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <Link
            href="/pokemon"
            className="group bg-gray-900 border border-gray-800 hover:border-purple-500/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] rounded-2xl p-6 text-left transition-all duration-300"
          >
            <div className="text-3xl mb-3">⚡</div>
            <h2 className="text-white font-bold text-lg mb-1 group-hover:text-purple-400 transition-colors">
              Pokédex
            </h2>
            <p className="text-gray-500 text-sm">
              Lista de Pokémon con ISR · Next.js Image · Dynamic routes
            </p>
            <span className="inline-block mt-3 text-xs text-purple-400 font-semibold uppercase tracking-wide">
              Ver Pokédex →
            </span>
          </Link>

          <Link
            href="/character"
            className="group bg-gray-900 border border-gray-800 hover:border-green-500/60 hover:shadow-[0_0_20px_rgba(74,222,128,0.15)] rounded-2xl p-6 text-left transition-all duration-300"
          >
            <div className="text-3xl mb-3">🛸</div>
            <h2 className="text-white font-bold text-lg mb-1 group-hover:text-green-400 transition-colors">
              Rick & Morty
            </h2>
            <p className="text-gray-500 text-sm">
              SSG + ISR + CSR · Búsqueda en tiempo real · generateStaticParams
            </p>
            <span className="inline-block mt-3 text-xs text-green-400 font-semibold uppercase tracking-wide">
              Ver personajes →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
