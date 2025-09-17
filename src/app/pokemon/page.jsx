'use client'; 

import React, { useEffect, useState } from "react";

/**
 * Grid4x5_ImageRenderer.jsx
 *
 * Componente React listo para renderizar un grid 4x5 (20 casillas) que obtiene
 * imágenes desde una API que devuelve un JSON.
 *
 * Características:
 * - Grid fijo de 4 columnas x 5 filas (20 casillas). Si la API devuelve menos
 * de 20 imágenes, las casillas restantes muestran un placeholder.
 * - Responsive: en pantallas chicas el grid colapsa (2 columnas o 1 columna), pero
 * conserva la idea visual de filas.
 * - Lazy-loading de imágenes y manejo básico de error y loading.
 * - Parámetros configurables:
 * - apiEndpoint: URL a la que se hace fetch para obtener el JSON.
 * - extractImage: función opcional para extraer la URL de imagen desde cada
 * objeto del JSON (por defecto busca .image || .sprite || .url).
 *
 * Uso:
 * <Grid4x5_ImageRenderer apiEndpoint={"/api/pokemons"} />
 *
 */

export default function Grid4x5_ImageRenderer({
  apiEndpoint = "https://pokeapi.co/api/v2/pokemon/?limit=40",
  // CORRECCIÓN 1: La función extractImage ahora usa "item" en lugar de "pokemon".
  extractImage = (item) => item.sprites?.front_default || item.image || item.sprite || item.url || null,
  className = "",
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    fetch(apiEndpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!mounted) return;
        const data = Array.isArray(json) ? json : json.results || json.items || [];
        
        // CORRECCIÓN 2: Se hace un fetch adicional para cada Pokémon para obtener sus detalles.
        const promises = data.map((pokemon) => 
          fetch(pokemon.url).then((res) => res.json())
        );

        return Promise.all(promises);
      })
      .then((detailedPokemonList) => {
        if (!mounted) return;
        setItems(detailedPokemonList); 
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(err);
        setError(err.message || "Error fetching images");
      })
      .finally(() => mounted && setLoading(false));

    return () => (mounted = false);
  }, [apiEndpoint]);

  // Queremos 4 columnas x 5 filas = 20 casillas
  const SLOTS = 40;
  const rendered = Array.from({ length: SLOTS }).map((_, idx) => {
    const item = items[idx] || null;
    const imgUrl = item ? extractImage(item) : null;
    return { idx, item, imgUrl };
  });

  return (
    <div className={`max-w-10xl mx-auto p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold">POKE-GALERÍA</h3>
        {loading ? (
          <span className="text-sm opacity-70">Cargando imágenes...</span>
        ) : error ? (
          <span className="text-sm text-red-600">Error: {error}</span>
        ) : (
          <span className="text-sm opacity-70">Mostrando {Math.min(items.length, SLOTS)} de {SLOTS}</span>
        )}
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
        style={{
          // Forzar 4x5 layout visual: md y arriba serán 4 columnas
        }}
      >
        {rendered.map(({ idx, imgUrl, item }) => (
          <div
            key={idx}
            className="relative rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm h-40 flex items-center justify-center"
          >
            {imgUrl ? (
              <img
                src={imgUrl}
                alt={(item && (item.name || item.title || `img-${idx}`)) || `img-${idx}`}
                loading="lazy"
                className="object-contain w-full h-full p-2"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  // opcional: podrías mostrar un fallback si falla la carga
                }}
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center px-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7l9 6 9-6" />
                </svg>
                <div className="text-xs text-gray-500">Vacío</div>
              </div>
            )}

            {/* Overlay sutil con el índice o nombre */}
            {item && (
              <div className="absolute bottom-1 left-1 right-1 px-2 py-1 bg-white/60 backdrop-blur-sm text-xs truncate">
                {item.name || item.title || `#${idx + 1}`}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 text-xs text-gray-500">Consejo: la API puede devolver la lista de pokémones en formato JSON. Asegurate que cada objeto tenga una propiedad con la URL de imagen (por ejemplo <code>image</code> o <code>sprites.front_default</code>); si no, pasá una <code>extractImage</code> personalizada.</div>
    </div>
  );
}