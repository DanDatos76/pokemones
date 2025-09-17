'use client'; 

import React, { useEffect, useState, useRef } from "react";
import Chart from 'chart.js/auto';

/**
 * PokemonHeightChart.jsx
 *
 * Componente React para renderizar un gráfico de líneas comparativo
 * de la altura de los 20 primeros Pokémon de la API.
 *
 */
export default function Alto({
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

    fetch(apiEndpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!mounted) return;
        const data = Array.isArray(json) ? json : json.results || json.items || [];
        
        const promises = data.map((pokemon) => 
          fetch(pokemon.url).then((res) => res.json())
        );

        return Promise.all(promises);
      })
      .then((detailedPokemonList) => {
        if (!mounted) return;
        
        // Extraemos los nombres y alturas para el gráfico
        const chartData = {
          labels: detailedPokemonList.map(p => p.name),
          datasets: [{
            label: 'Altura (en decímetros)',
            data: detailedPokemonList.map(p => p.height),
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.5)',
            tension: 0.3, // Esto suaviza la línea
            pointBackgroundColor: 'rgb(75, 192, 192)',
          }]
        };
        
        if (chartInstanceRef.current) {
          chartInstanceRef.current.destroy();
        }

        if (chartRef.current) {
          chartInstanceRef.current = new Chart(chartRef.current, {
            type: 'line', // Cambiamos el tipo de gráfico a 'line'
            data: chartData,
            options: {
              responsive: true,
              scales: {
                y: {
                  beginAtZero: true
                }
              },
              plugins: {
                tooltip: {
                  callbacks: {
                    label: function(context) {
                      let label = context.dataset.label || '';
                      if (label) {
                        label += ': ';
                      }
                      if (context.parsed.y !== null) {
                        label += context.parsed.y + ' dm';
                      }
                      return label;
                    }
                  }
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
        <h3 className="text-lg font-semibold">Gráfico de Altura de Pokémon</h3>
        {loading ? (
          <span className="text-sm opacity-70">Cargando datos...</span>
        ) : error ? (
          <span className="text-sm text-red-600">Error: {error}</span>
        ) : (
          <span className="text-sm opacity-70">Gráfico de altura de los primeros 20 Pokémon</span>
        )}
      </div>
      
      <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm p-4">
        <canvas ref={chartRef}></canvas>
      </div>

      <div className="mt-3 text-xs text-gray-500">
        La altura de los Pokémon se mide en decímetros (dm). 10 dm = 1 metro.
      </div>
    </div>
  );
}