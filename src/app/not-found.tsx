import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-10 max-w-md w-full text-center shadow-2xl">
        <div className="text-7xl font-black text-gray-700 mb-2">404</div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Página no encontrada
        </h2>
        <p className="text-gray-400 text-sm mb-6">
          La página que buscas no existe o fue movida.
        </p>
        <Link
          href="/"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg transition"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
