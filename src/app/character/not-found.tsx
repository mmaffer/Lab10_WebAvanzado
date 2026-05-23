import Link from "next/link";

export default function CharacterNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-9xl font-black text-gray-800 mb-4 leading-none">
          404
        </div>
        <h2 className="text-3xl font-black text-white mb-2">
          Personaje no encontrado
        </h2>
        <p className="text-gray-500 mb-8">
          Este personaje no existe en ningún universo conocido.
          Puede que Rick lo haya borrado del multiverso.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/character"
            className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-2.5 rounded-full transition text-sm"
          >
            Ver todos los personajes
          </Link>
          <Link
            href="/character/search"
            className="bg-gray-800 hover:bg-gray-700 text-white font-bold px-6 py-2.5 rounded-full transition text-sm"
          >
            Buscar
          </Link>
        </div>
      </div>
    </div>
  );
}
