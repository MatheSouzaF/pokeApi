import { useState } from "react";
import "./App.css";
import { PokemonList } from "./Components/PokemonList";
import { Pagination } from "./Components/Pagination";
import { PokemonDetails } from "./Components/PokemonDetails";
import { SearchPokemon } from "./Components/SearchPokemon";

function App() {
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  return (
    <main className="py-20">
      <h1 className="mb-10 text-5xl font-bold text-center text-white">PokeAPI Pokedex</h1>

      <SearchPokemon onSearch={setSelected}/>
      <PokemonList
        page={page}
        pageSize={20}
        onPick={(name) => setSelected(name)}
      />

      <Pagination
        page={page}
        onPrev={() => setPage((p) => Math.max(1, p - 1))}
        onNext={() => setPage((p) => p + 1)}
      />

      {selected && (
        <>
          <hr />
          <PokemonDetails name={selected} onClose={() => setSelected(null)} />
        </>
      )}
    </main>
  );
}
export default App;
