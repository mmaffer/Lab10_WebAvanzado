"use client";

import { useEffect } from "react";
import { IoGameController, IoRefresh, IoWarning } from "react-icons/io5";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PokemonError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Error en Pokédex:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 flex items-center justify-center p-6">
      <div className="bg-black bg-opacity-50 backdrop-blur-sm border border-purple-700 rounded-2xl p-10 max-w-lg w-full text-center shadow-2xl">

        <div className="flex justify-center mb-4 text-yellow-400">
          <IoWarning size={64} />
        </div>

        <div className="flex items-center justify-center gap-2 mb-2">
          <IoGameController size={28} className="text-purple-400" />
          <h2 className="text-2xl font-bold text-white">
            ¡La Pokédex falló!
          </h2>
        </div>

        <p className="text-gray-400 mt-2 mb-2 text-sm">
          No se pudo cargar la información de los Pokémon.
        </p>

        {error.message && (
          <p className="text-red-400 text-xs bg-red-950 border border-red-800 rounded-lg px-4 py-2 mb-6 font-mono">
            {error.message}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            <IoRefresh size={18} />
            Reintentar
          </button>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
