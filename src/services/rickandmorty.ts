import {
  RickMortyCharacter,
  RickMortyApiResponse,
  CharacterSearchParams,
} from "@/types/rickandmorty";

const BASE_URL = "https://rickandmortyapi.com/api";

/**
 * SSG: force-cache cachea la respuesta en build time.
 * La lista de personajes no cambia frecuentemente, por lo que es ideal
 * generarla una sola vez durante el build y servirla como HTML estático.
 */
export async function getAllCharacters(page = 1): Promise<RickMortyApiResponse> {
  const res = await fetch(`${BASE_URL}/character?page=${page}`, {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Error al obtener personajes");
  return res.json();
}

/**
 * ISR: revalidate cada 10 días (864000 s).
 * Los detalles de personajes son datos estables — un ISR largo minimiza
 * las llamadas a la API sin sacrificar frescura ante actualizaciones eventuales.
 */
export async function getCharacterById(id: number): Promise<RickMortyCharacter> {
  const res = await fetch(`${BASE_URL}/character/${id}`, {
    next: { revalidate: 864000 },
  });
  if (!res.ok) throw new Error(`Personaje #${id} no encontrado`);
  return res.json();
}

/**
 * ISR: mismo criterio que getCharacterById.
 * Busca por nombre y retorna el primer resultado.
 */
export async function getCharacterByName(
  name: string
): Promise<RickMortyCharacter | null> {
  const res = await fetch(
    `${BASE_URL}/character?name=${encodeURIComponent(name)}`,
    { next: { revalidate: 864000 } }
  );
  if (!res.ok) return null;
  const data: RickMortyApiResponse = await res.json();
  return data.results[0] ?? null;
}

/**
 * Para generateStaticParams: obtiene { id, name } de TODOS los personajes.
 * Fetching secuencial (no paralelo) para no saturar la API y evitar 429.
 * Se ejecuta solo en build time — la latencia es aceptable en ese contexto.
 */
export async function getAllCharacterParams(): Promise<
  { id: string; name: string }[]
> {
  const first = await getAllCharacters(1);
  const totalPages = first.info.pages;
  const params = first.results.map((c) => ({
    id: String(c.id),
    name: c.name,
  }));

  for (let page = 2; page <= totalPages; page++) {
    const data = await getAllCharacters(page);
    params.push(...data.results.map((c) => ({ id: String(c.id), name: c.name })));
  }

  return params;
}

/**
 * CSR: cache: "no-store" para que cada búsqueda vaya directo a la API.
 * Esta función se llama desde el cliente (useEffect) mientras el usuario
 * escribe, por lo que necesita datos frescos en cada petición.
 */
export async function searchCharacters(
  params: CharacterSearchParams
): Promise<RickMortyApiResponse> {
  const query = new URLSearchParams();
  if (params.name) query.set("name", params.name);
  if (params.status) query.set("status", params.status);
  if (params.species) query.set("species", params.species);
  if (params.type) query.set("type", params.type);
  if (params.gender) query.set("gender", params.gender);
  if (params.page) query.set("page", String(params.page));

  const res = await fetch(`${BASE_URL}/character?${query.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("No se encontraron personajes");
  return res.json();
}
