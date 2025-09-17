
import PokemonWeightChart from '../../components/Peso';

import Alto from '../../components/Alto';

export default function Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold">📈 Dashboard Estadísticas</h1>
      <p className="mt-2">Resumen de estadísticas globales.</p>
      <PokemonWeightChart  />

      <div>
      <Alto  />
      
    </div>

    </div>
   
  );
}
