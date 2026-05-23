"use client";

/**
 * CSR (Client Side Rendering): Este componente usa useState y useEffect
 * porque necesita reaccionar al input del usuario en tiempo real.
 * No puede ser un Server Component ya que depende de estado del cliente
 * y hace fetch dinámico por cada cambio en los filtros.
 */

import { useState, useEffect, useCallback } from "react";
import { RickMortyCharacter } from "@/types/rickandmorty";
import CharacterCard from "./CharacterCard";

type Status = "" | "alive" | "dead" | "unknown";
type Gender = "" | "female" | "male" | "genderless" | "unknown";

const BASE = "https://rickandmortyapi.com/api/character";

export default function SearchClient() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>("");
  const [gender, setGender] = useState<Gender>("");
  const [type, setType] = useState("");

  const [characters, setCharacters] = useState<RickMortyCharacter[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);
    setTouched(true);

    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (status) params.set("status", status);
    if (gender) params.set("gender", gender);
    if (type.trim()) params.set("type", type.trim());

    try {
      // CSR: no-store para resultados siempre frescos mientras el usuario busca
      const res = await fetch(`${BASE}?${params.toString()}`, {
        cache: "no-store",
      });

      if (res.status === 404) {
        setCharacters([]);
        setTotal(0);
        setError("No se encontraron personajes con esos filtros.");
        return;
      }

      if (!res.ok) throw new Error("Error al conectar con la API.");

      const data = await res.json();
      setCharacters(data.results);
      setTotal(data.info.count);
    } catch {
      setError("Error al conectar con la API. Intenta de nuevo.");
      setCharacters([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [name, status, gender, type]);

  // Debounce: espera 400ms después del último cambio antes de hacer fetch
  useEffect(() => {
    if (!name && !status && !gender && !type) {
      setTouched(false);
      setCharacters([]);
      setError(null);
      return;
    }

    const timer = setTimeout(fetchCharacters, 400);
    return () => clearTimeout(timer);
  }, [name, status, gender, type, fetchCharacters]);

  const hasFilters = name || status || gender || type;

  return (
    <div className="px-6 py-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-white mb-1">
          Buscar <span className="text-green-400">Personajes</span>
        </h1>
        <p className="text-gray-500 text-sm">
          Filtra por nombre, estado, género o tipo — resultados en tiempo real.
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Nombre */}
          <div className="relative">
            <svg className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Nombre..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-9 pr-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500/20 focus:outline-none transition text-sm"
            />
          </div>

          {/* Estado */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:border-green-500 focus:outline-none transition text-white"
          >
            <option value="">Todos los estados</option>
            <option value="alive">Vivo</option>
            <option value="dead">Muerto</option>
            <option value="unknown">Desconocido</option>
          </select>

          {/* Género */}
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as Gender)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:border-green-500 focus:outline-none transition text-white"
          >
            <option value="">Todos los géneros</option>
            <option value="female">Femenino</option>
            <option value="male">Masculino</option>
            <option value="genderless">Sin género</option>
            <option value="unknown">Desconocido</option>
          </select>

          {/* Tipo */}
          <input
            type="text"
            placeholder="Tipo (ej: Parasite)..."
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500/20 focus:outline-none transition text-sm"
          />
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-10 h-10 border-[3px] border-green-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Buscando en el multiverso...</p>
        </div>
      )}

      {/* Error / sin resultados */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <div className="text-5xl">🛸</div>
          <p className="text-gray-400 text-lg font-medium">{error}</p>
          <p className="text-gray-600 text-sm">Intenta con otros filtros.</p>
        </div>
      )}

      {/* Estado inicial */}
      {!loading && !touched && !hasFilters && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <div className="text-5xl">🔍</div>
          <p className="text-gray-500 text-lg">Escribe algo para comenzar la búsqueda.</p>
        </div>
      )}

      {/* Resultados */}
      {!loading && !error && characters.length > 0 && (
        <>
          <p className="text-gray-500 text-sm mb-5">
            <span className="text-green-400 font-bold">{total}</span> resultado(s) — mostrando {characters.length}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {characters.map((c) => (
              <CharacterCard key={c.id} character={c} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
