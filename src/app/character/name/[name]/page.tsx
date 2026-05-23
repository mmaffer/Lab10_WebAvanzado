/**
 * Ruta /character/name/[name]
 *
 * ISR: revalidate 10 días — misma lógica que /character/[id].
 * generateStaticParams: pre-genera rutas para TODOS los nombres de personajes
 * en build time. Los nombres con espacios se encodean como %20.
 * En runtime, redirige a la URL canónica /character/[id] para evitar
 * contenido duplicado en SEO.
 */

import { notFound, redirect } from "next/navigation";
import { getAllCharacterParams, getCharacterByName } from "@/services/rickandmorty";

export const revalidate = 864000;

interface PageProps {
  params: Promise<{ name: string }>;
}

/**
 * generateStaticParams: genera una ruta estática por cada nombre de personaje.
 * Usa el mismo fetch secuencial que /character/[id] para no duplicar requests
 * (Next.js deduplica las llamadas a force-cache dentro del mismo build).
 */
export async function generateStaticParams() {
  try {
    const all = await getAllCharacterParams();
    return all.map(({ name }) => ({ name: encodeURIComponent(name) }));
  } catch {
    return [];
  }
}

export default async function CharacterByNamePage({ params }: PageProps) {
  const { name } = await params;
  const decoded = decodeURIComponent(name);

  const character = await getCharacterByName(decoded);
  if (!character) notFound();

  // Redirige a la URL canónica por ID (evita duplicados en SEO)
  redirect(`/character/${character.id}`);
}
