import { IoGameController, IoSearch } from "react-icons/io5";
import Link from "next/link";

export default function PokemonNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 flex items-center justify-center p-6">
      <div className="bg-black bg-opacity-50 backdrop-blur-sm border border-purple-700 rounded-2xl p-10 max-w-lg w-full text-center shadow-2xl">

        <div className="flex justify-center mb-4 text-purple-400">
          <IoSearch size={64} />
        </div>

        <div className="text-6xl font-black text-purple-700 mb-2">404</div>

        <div className="flex items-center justify-center gap-2 mb-2">
          <IoGameController size={24} className="text-purple-400" />
          <h2 className="text-2xl font-bold text-white">
            Pokémon no encontrado
          </h2>
        </div>

        <p className="text-gray-400 text-sm mt-2 mb-6">
          Este Pokémon no existe en la Pokédex. Puede que el nombre sea incorrecto
          o que aún no hayamos logrado atraparlo.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/pokemon"
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            Ver todos los Pokémon
          </Link>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
