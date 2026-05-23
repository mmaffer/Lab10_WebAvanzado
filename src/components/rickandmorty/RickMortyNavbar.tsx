import Link from "next/link";

export default function RickMortyNavbar() {
  return (
    <nav className="bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/character"
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl font-black text-white group-hover:text-green-400 transition-colors tracking-tight">
            Rick <span className="text-green-400 group-hover:text-white transition-colors">&</span> Morty
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/character"
            className="text-gray-400 hover:text-white hover:bg-gray-800 transition-all px-4 py-2 rounded-lg text-sm font-medium"
          >
            Personajes
          </Link>
          <Link
            href="/character/search"
            className="text-gray-400 hover:text-white hover:bg-gray-800 transition-all px-4 py-2 rounded-lg text-sm font-medium"
          >
            Buscar
          </Link>
        </div>
      </div>
    </nav>
  );
}
