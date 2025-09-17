// ./src/app/page.js

async function traerPokemon(numero) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`);
  return response.json();
}

export default async function Page() {
  // Obtener lista de Pokémon
  let arrayPokemon = [];
  for (let index = 1; index <= 40; index++) {
    let data = await traerPokemon(index);
    arrayPokemon.push(data);
    
  }

  return (
    <main style={{ padding: "2rem" }}>

      <h1 style={{ marginBottom: "2rem" }}>BIENVENIDOS AMIGOS... </h1>
      <h1 style={{ marginBottom: "1rem" }}>Lista de Pokemones </h1>

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          textAlign: "left",
        }}
      >
        <thead>
          <tr>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>ID</th>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Name</th>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Abilities</th>
            
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Height
</th>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>weight</th>
            <th style={{ borderBottom: "2px solid #ccc", padding: "8px" }}>Image</th>
          </tr>
        </thead>
        <tbody>
          {arrayPokemon.map((pokemon) => (
            <tr key={pokemon.id}>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.id}
              </td>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.name}
              </td>
              <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.abilities.map(ability => ability.ability.name)}
              </td>

                <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.height
}
              </td>
               <td style={{ borderBottom: "1px solid #eee", padding: "8px" }}>
                {pokemon.weight}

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
