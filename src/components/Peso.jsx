'use client'; 

import React, { useEffect, useState, useRef } from "react";
import Chart from 'chart.js/auto';

/**
 * PokemonWeightChart.jsx
 *
 * Componente React para renderizar un gráfico de barras comparativo
 * del peso de los 20 primeros Pokémon de la API.
 *
 */
export default function PokemonWeightChart({
  apiEndpoint = "https://pokeapi.co/api/v2/pokemon/?limit=40",
  className = "",
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    // Fetch inicial para obtener la lista de los 20 Pokémon
    fetch(apiEndpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!mounted) return;
        const data = Array.isArray(json) ? json : json.results || json.items || [];
        
        // Hacemos un fetch adicional para obtener los detalles (incluyendo el peso) de cada Pokémon
        const promises = data.map((pokemon) => 
          fetch(pokemon.url).then((res) => res.json())
        );

        return Promise.all(promises);
      })
      .then((detailedPokemonList) => {
        if (!mounted) return;
        
        // Extraemos los nombres y pesos para el gráfico
        const chartData = {
          labels: detailedPokemonList.map(p => p.name),
          datasets: [{
            label: 'Peso (en hectogramos)',
            data: detailedPokemonList.map(p => p.weight),
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
          }]
        };
        
        // Si ya existe una instancia del gráfico, la destruimos antes de crear una nueva
        if (chartInstanceRef.current) {
          chartInstanceRef.current.destroy();
        }

        // Creamos el nuevo gráfico
        if (chartRef.current) {
          chartInstanceRef.current = new Chart(chartRef.current, {
            type: 'bar',
            data: chartData,
            options: {
              responsive: true,
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }
          });
        }
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(err);
        setError(err.message || "Error fetching data");
      })
      .finally(() => mounted && setLoading(false));

    // Función de limpieza para destruir el gráfico al desmontar el componente
    return () => {
      mounted = false;
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [apiEndpoint]);

  return (
    <div className={`max-w-5xl mx-auto p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Gráfico de Peso de Pokémon</h3>
        {loading ? (
          <span className="text-sm opacity-70">Cargando datos...</span>
        ) : error ? (
          <span className="text-sm text-red-600">Error: {error}</span>
        ) : (
          <span className="text-sm opacity-70">Gráfico de peso de los primeros 20 Pokémon</span>
        )}
      </div>
      
      <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm p-4">
        {/* Este es el elemento canvas donde se dibujará el gráfico */}
        <canvas ref={chartRef}></canvas>
      </div>

      <div className="mt-3 text-xs text-gray-500">
        El peso de los Pokémon se mide en hectogramos (hg). 10 hg = 1 kg.
      </div>
    </div>
  );
}