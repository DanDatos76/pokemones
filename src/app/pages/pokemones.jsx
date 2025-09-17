"use client";

import { useState, useEffect } from "react";

export default function PokePanel() {
  const [pokemon, setPokemon] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [list, setList] = useState<any[]>([]);
  const [page, setPage] = useState(0);

  // Buscar un Pokémon por nombre o ID
  const fetchPokemon = async (query: string) => {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      if (!res.ok) throw new Error("No encontrado");
      const data = await res.json();
      setPokemon(data);
    } catch (err) {
      setPokemon(null);
    }
  };

  // Listar Pokémon con paginación
  const fetchList = async (offset: number) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=10`);
    const data = await res.json();
    setList(data.results);
  };

  useEffect(() => {
    fetchList(page * 10);
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">⚡ PokePanel Cyber ⚡</h1>

      {/* Buscador */}
      <div className="flex justify-center gap-2 mb-6">
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg text-black"
        />
        <button
          onClick={() => fetchPokemon(search)}
          className="bg-blue-600 hover:bg-blue-800 px-4 py-2 rounded-lg"
        >
          Buscar
        </button>
      </div>

      {/* Detalle del Pokémon */}
      {pokemon && (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg max-w-md mx-auto mb-6">
          <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="mx-auto my-4"
          />
          <p><span className="font-bold">ID:</span> {pokemon.id}</p>
          <p><span className="font-bold">Altura:</span> {pokemon.height}</p>
          <p><span className="font-bold">Peso:</span> {pokemon.weight}</p>
          <p className="mt-2">
            <span className="font-bold">Tipos:</span>{" "}
            {pokemon.types.map((t: any) => t.type.name).join(", ")}
          </p>
          <p className="mt-2">
            <span className="font-bold">Habilidades:</span>{" "}
            {pokemon.abilities.map((a: any) => a.ability.name).join(", ")}
          </p>
        </div>
      )}

      {/* Lista de Pokémon */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg max-w-2xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Lista de Pokémon</h2>
        <ul className="grid grid-cols-2 gap-4">
          {list.map((poke) => (
            <li
              key={poke.name}
              className="p-3 bg-gray-700 rounded-lg hover:bg-gray-600 cursor-pointer"
              onClick={() => fetchPokemon(poke.name)}
            >
              {poke.name}
            </li>
          ))}
        </ul>

        {/* Paginación */}
        <div className="flex justify-between mt-4">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
            className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-800"
          >
            ⬅ Anterior
          </button>
          <button
            onClick={() => setPage((p) => p + 1)}
            className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-800"
          >
            Siguiente ➡
          </button>
        </div>
      </div>
    </div>
  );
}
