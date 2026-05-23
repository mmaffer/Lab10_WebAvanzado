/**
 * SSG (Static Site Generation):
 * Se usa force-cache para que Next.js pre-renderice esta página en build time
 * y la sirva como HTML estático. La lista de personajes cambia raramente,
 * por lo que no necesitamos SSR (nuevo fetch en cada request). Resultado:
 * TTFB mínimo y sin carga en el servidor en producción.
 */

import { Metadata } from "next";
import Link from "next/link";
import { getAllCharacters } from "@/services/rickandmorty";
import CharacterCard from "@/components/rickandmorty/CharacterCard";

export const metadata: Metadata = {
  title: "Personajes | Rick & Morty",
  description:
    "Explora los 826 personajes del universo Rick and Morty con datos en tiempo real.",
};

export default async function CharacterListPage() {
  // SSG: force-cache — datos obtenidos en build time, sin fetch en cada visita
  const data = await getAllCharacters(1);

  return (
    <div className="px-6 py-10 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-1">
            Universo Rick & Morty
          </p>
          <h1 className="text-5xl font-black text-white leading-tight">
            Todos los<br />
            <span className="text-green-400">Personajes</span>
          </h1>
          <p className="text-gray-500 mt-3 text-sm">
            {data.info.count} personajes · {data.info.pages} páginas de la API
          </p>
        </div>

        <Link
          href="/character/search"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-full transition text-sm shrink-0"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Buscar personajes
        </Link>
      </div>

      {/* Grid — Lazy Loading en imágenes via CharacterCard */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      {/* Nota SSG */}
      <p className="text-center text-gray-700 text-xs mt-10">
        Mostrando página 1 de {data.info.pages} · generado estáticamente (SSG)
      </p>
    </div>
  );
}
