// app/page.tsx
import React from "react";

type Pokemon = {
  name: string;
  id: number;
  color: string;
  habitat: string | null;
};

async function getPokemonSpecies(name: string): Promise<Pokemon> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${name}`);
  const data = await res.json();

  return {
    name: data.name,
    id: data.id,
    color: data.color.name,
    habitat: data.habitat ? data.habitat.name : "Desconocido",
  };
}

async function getPokemons(): Promise<Pokemon[]> {
  // Traemos la lista de Pokémon (limit 20)
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  const data = await res.json();

  // Para cada Pokémon traemos su especie
  const pokemons = await Promise.all(
    data.results.map(async (pokemon: { name: string }) => {
      return await getPokemonSpecies(pokemon.name);
    })
  );

  return pokemons;
}

export default async function Page() {
  const pokemons = await getPokemons();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Listado de Pokémones</h1>
      <table border={1} cellPadding={10} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Color</th>
            <th>Hábitat</th>
          </tr>
        </thead>
        <tbody>
          {pokemons.map((pokemon) => (
            <tr key={pokemon.id}>
              <td>{pokemon.id}</td>
              <td>{pokemon.name}</td>
              <td>{pokemon.color}</td>
              <td>{pokemon.habitat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
