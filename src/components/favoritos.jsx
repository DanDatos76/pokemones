'use client'; 
import React, { useEffect, useState, useRef } from "react";


import { use } from "react";

// ./src/app/page.js


// Función para obtener los datos de un Pokémon por su ID
async function traerPokemon(numero) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`);
  if (!response.ok) {
    throw new Error(`Error al obtener datos del Pokémon ${numero}: ${response.statusText}`);
  }
  return response.json();
}

export default async function Page() {
  // Obtener datos de los primeros 20 Pokémon (un número suficiente para encontrar 20 pesados)
  // Nota: La API no tiene un endpoint para "los más pesados".
  // Debemos obtener una muestra grande y luego ordenarla.
  let arrayPokemon = [];
  try {
    const fetchPromises = [];
    // Recopilamos promesas para los primeros 20 Pokémon para un ejemplo.
    for (let index = 1; index <= 20; index++) {
      fetchPromises.push(traerPokemon(index));
    }
    const allPokemonData = await Promise.all(fetchPromises);
    arrayPokemon = allPokemonData;

    // 1. Ordenar por peso de mayor a menor
    arrayPokemon.sort((a, b) => b.weight - a.weight);

    // 2. Tomar solo los primeros 10 (los más pesados)
    arrayPokemon = arrayPokemon.slice(0, 10);

  } catch (error) {
    console.error("Hubo un error al obtener o procesar los datos de los Pokémon:", error);
    // En un entorno de producción, podrías mostrar un mensaje de error al usuario.
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1 style={{ marginBottom: "2rem" }}>BIENVENIDOS AMIGOS...</h1>
      <h1 style={{ marginBottom: "1rem" }}>20 Pokémones con Mayor Peso</h1>

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          textAlign: "left",
        }}
      >
        <thead>
          <tr>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Nombre</th>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Peso</th>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Imagen</th>
          </tr>
        </thead>
        <tbody>
          {arrayPokemon.map((pokemon) => (
            <tr key={pokemon.id}>
              
              <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.name}
              </td>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.weight} hg
              </td>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                <img
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                  width={50}
                  height={50}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}