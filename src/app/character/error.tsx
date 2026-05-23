"use client";

import { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CharacterError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Rick & Morty error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">🛸</div>
        <h2 className="text-3xl font-black text-white mb-2">
          ¡Wubba Lubba Dub Dub!
        </h2>
        <p className="text-gray-400 mb-2">
          {error.message || "Algo salió muy mal en el multiverso."}
        </p>
        {error.digest && (
          <p className="text-xs text-gray-600 font-mono mb-6">
            digest: {error.digest}
          </p>
        )}
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-2.5 rounded-full transition text-sm"
          >
            Reintentar
          </button>
          <Link
            href="/character"
            className="bg-gray-800 hover:bg-gray-700 text-white font-bold px-6 py-2.5 rounded-full transition text-sm"
          >
            Volver
          </Link>
        </div>
      </div>
    </div>
  );
}
