import Image from "next/image";
import Link from "next/link";
import { RickMortyCharacter, CharacterStatus } from "@/types/rickandmorty";

const STATUS_STYLES: Record<CharacterStatus, { dot: string; label: string }> = {
  Alive: { dot: "bg-green-400", label: "text-green-400" },
  Dead: { dot: "bg-red-400", label: "text-red-400" },
  unknown: { dot: "bg-gray-400", label: "text-gray-400" },
};

interface CharacterCardProps {
  character: RickMortyCharacter;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const status = STATUS_STYLES[character.status] ?? STATUS_STYLES.unknown;

  return (
    <Link href={`/character/${character.id}`}>
      <article className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-green-500/60 hover:shadow-[0_0_20px_rgba(74,222,128,0.15)] transition-all duration-300 cursor-pointer">
        {/* Imagen con Lazy Loading */}
        <div className="relative overflow-hidden">
          <Image
            src={character.image}
            alt={character.name}
            width={300}
            height={300}
            // Lazy loading: las imágenes fuera del viewport no se cargan hasta
            // que el usuario hace scroll, mejorando el LCP inicial.
            loading="lazy"
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/10 to-transparent" />

          {/* Status badge */}
          <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm rounded-full px-2.5 py-1">
            <span className={`w-2 h-2 rounded-full ${status.dot} animate-pulse`} />
            <span className={`text-xs font-semibold ${status.label}`}>
              {character.status}
            </span>
          </div>

          {/* ID badge */}
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1">
            <span className="text-xs text-gray-300">#{character.id}</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-white font-bold text-base truncate mb-1 group-hover:text-green-400 transition-colors">
            {character.name}
          </h3>
          <p className="text-gray-400 text-sm">{character.species}</p>
          <p className="text-gray-600 text-xs mt-1">{character.gender}</p>
        </div>
      </article>
    </Link>
  );
}
