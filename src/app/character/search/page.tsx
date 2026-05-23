/**
 * CSR (Client Side Rendering):
 * La búsqueda requiere estado interactivo (useState) y efectos (useEffect)
 * para reaccionar al input del usuario en tiempo real con debounce.
 * No puede ser Server Component: el HTML se genera en el cliente bajo demanda.
 * Ventaja: cero latencia de servidor por cada keystroke.
 */

import { Metadata } from "next";
import SearchClient from "@/components/rickandmorty/SearchClient";

export const metadata: Metadata = {
  title: "Buscar Personajes",
  description: "Busca y filtra personajes del universo Rick and Morty en tiempo real.",
};

export default function SearchPage() {
  return <SearchClient />;
}
