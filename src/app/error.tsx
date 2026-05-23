"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Error global:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 border border-red-500 rounded-2xl p-10 max-w-md w-full text-center shadow-2xl">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-red-400 mb-2">
          Algo salió mal
        </h2>
        <p className="text-gray-400 mb-6 text-sm">
          {error.message || "Ocurrió un error inesperado en la aplicación."}
        </p>
        {error.digest && (
          <p className="text-xs text-gray-600 mb-4">
            Código de error: <span className="text-gray-500">{error.digest}</span>
          </p>
        )}
        <button
          onClick={reset}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg transition"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}
