/**
 * ISR (Incremental Static Regeneration):
 * - generateStaticParams pre-genera rutas estáticas para TODOS los personajes
 *   en build time, haciendo fetch secuencial para no saturar la API.
 * - revalidate: 864000 s (10 días). Tras ese periodo, el próximo request
 *   regenera la página en background (stale-while-revalidate) sin downtime.
 * - dynamicParams = true (default): personajes no pre-generados se renderizan
 *   on-demand en la primera visita y se cachean con el mismo ISR.
 */

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { getCharacterById, getAllCharacterParams } from "@/services/rickandmorty";
import { CharacterStatus } from "@/types/rickandmorty";

// ISR: revalidar cada 10 días (10 × 24 × 60 × 60 = 864 000 s)
export const revalidate = 864000;

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * generateStaticParams: Next.js llama esta función UNA VEZ en build time (npm run build).
 * Retorna todos los IDs → Next.js pre-renderiza /character/[id] para cada uno.
 * Fetching secuencial para evitar rate-limit (42 páginas × 20 personajes = 826 rutas).
 *
 * En dev con Turbopack se llama por cada visita (no en build time), lo que puede
 * provocar 429. El try-catch devuelve [] y dynamicParams = true (default) genera
 * las rutas on-demand con ISR, sin ningún impacto en producción.
 */
export async function generateStaticParams() {
  try {
    const all = await getAllCharacterParams();
    return all.map(({ id }) => ({ id }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const c = await getCharacterById(Number(id));
    return {
      title: c.name,
      description: `${c.species} · ${c.status} · ${c.gender} · Origen: ${c.origin.name}`,
      openGraph: { images: [{ url: c.image }] },
    };
  } catch {
    return { title: "Personaje no encontrado" };
  }
}

/* ── Helpers ─────────────────────────────────────────────────────────── */

const STATUS_CONFIG: Record<CharacterStatus, { color: string; ring: string; dot: string }> = {
  Alive:   { color: "text-green-400", ring: "ring-green-500/30 bg-green-500/10",  dot: "bg-green-400"  },
  Dead:    { color: "text-red-400",   ring: "ring-red-500/30 bg-red-500/10",      dot: "bg-red-400"    },
  unknown: { color: "text-gray-400",  ring: "ring-gray-500/30 bg-gray-500/10",    dot: "bg-gray-400"   },
};

function Field({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-1.5">{label}</p>
      <p className={`text-white text-sm font-semibold break-all ${mono ? "font-mono text-green-400 text-xs" : ""}`}>
        {value || "—"}
      </p>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function CharacterDetailPage({ params }: PageProps) {
  const { id } = await params;

  let character;
  try {
    character = await getCharacterById(Number(id));
  } catch {
    notFound();
  }
  if (!character) notFound();

  const st = STATUS_CONFIG[character.status] ?? STATUS_CONFIG.unknown;
  const createdAt = new Date(character.created).toLocaleString("es-PE", {
    year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      {/* ── Breadcrumb ── */}
      <Link
        href="/character"
        className="inline-flex items-center gap-1.5 text-gray-500 hover:text-green-400 transition text-sm mb-8"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Todos los personajes
      </Link>

      {/* ── Hero: imagen + datos principales ── */}
      <div className="grid md:grid-cols-[340px_1fr] gap-8 items-start">

        {/* Imagen */}
        <div className="relative rounded-2xl overflow-hidden ring-1 ring-gray-800 shadow-2xl">
          <Image
            src={character.image}
            alt={character.name}
            width={500}
            height={500}
            className="w-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />

          {/* Status badge */}
          <div className={`absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full ring-1 backdrop-blur-sm ${st.ring}`}>
            <span className={`w-2.5 h-2.5 rounded-full ${st.dot} animate-pulse`} />
            <span className={`text-sm font-bold ${st.color}`}>{character.status}</span>
          </div>

          {/* ID badge */}
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-xs text-gray-300 font-mono">#{character.id}</span>
          </div>
        </div>

        {/* Datos */}
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-green-400 text-xs font-semibold uppercase tracking-widest mb-1">
              Personaje #{character.id}
            </p>
            <h1 className="text-4xl font-black text-white leading-tight">{character.name}</h1>
          </div>

          {/* Todos los campos del response ── */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="ID"       value={String(character.id)} />
            <Field label="Estado"   value={character.status} />
            <Field label="Especie"  value={character.species} />
            <Field label="Género"   value={character.gender} />
            <Field label="Tipo"     value={character.type || "N/A"} />
            <Field label="Episodios" value={`${character.episode.length} apariciones`} />
          </div>

          {/* Origen */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2">Origen</p>
            <p className="text-white font-semibold text-sm mb-1">{character.origin.name}</p>
            {character.origin.url && (
              <p className="text-green-400 text-xs font-mono truncate">{character.origin.url}</p>
            )}
          </div>

          {/* Ubicación actual */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2">Última ubicación</p>
            <p className="text-white font-semibold text-sm mb-1">{character.location.name}</p>
            {character.location.url && (
              <p className="text-green-400 text-xs font-mono truncate">{character.location.url}</p>
            )}
          </div>

          {/* Fecha de creación */}
          <Field label="Creado el" value={createdAt} />

          {/* URL del personaje en la API */}
          <Field label="URL en la API" value={character.url} mono />
        </div>
      </div>

      {/* ── Episodios completos ── */}
      <div className="mt-10 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-lg mb-1">
          Episodios en los que aparece
          <span className="text-green-400 font-black ml-2">({character.episode.length})</span>
        </h2>
        <p className="text-gray-600 text-xs mb-4">URLs completas del response de la API</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {character.episode.map((epUrl, i) => {
            const epNum = epUrl.split("/").pop();
            return (
              <div
                key={i}
                className="bg-gray-800 border border-gray-700 rounded-lg p-3 hover:border-green-500/40 transition"
              >
                <p className="text-green-400 text-xs font-bold mb-1">Episodio {epNum}</p>
                <p className="text-gray-500 text-[10px] font-mono truncate">{epUrl}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Resumen del response JSON ── */}
      <div className="mt-6 bg-gray-900/40 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-base mb-4">
          Todos los campos del{" "}
          <span className="text-green-400 font-mono text-sm">response</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Field label="id"              value={String(character.id)} />
          <Field label="name"            value={character.name} />
          <Field label="status"          value={character.status} />
          <Field label="species"         value={character.species} />
          <Field label="type"            value={character.type || "(vacío)"} />
          <Field label="gender"          value={character.gender} />
          <Field label="origin.name"     value={character.origin.name} />
          <Field label="origin.url"      value={character.origin.url || "(vacío)"} mono />
          <Field label="location.name"   value={character.location.name} />
          <Field label="location.url"    value={character.location.url || "(vacío)"} mono />
          <Field label="episode (count)" value={`${character.episode.length} URLs`} />
          <Field label="created"         value={character.created} />
          <div className="sm:col-span-2 lg:col-span-3">
            <Field label="url" value={character.url} mono />
          </div>
        </div>
      </div>

    </div>
  );
}
