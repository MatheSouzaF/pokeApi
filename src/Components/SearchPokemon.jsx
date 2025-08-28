// ./Components/SearchPokemon.jsx
import { useEffect, useState } from "react";

export const SearchPokemon = ({ onSearch, auto = false }) => {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const name = text.trim().toLowerCase();
    if (!name) return;
    onSearch(name);          // -> App.setSelected(name)
  }

  // (opcional) auto-busca enquanto digita, com debounce de 400ms
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => {
      const name = text.trim().toLowerCase();
      if (name.length >= 2) onSearch(name);
    }, 400);
    return () => clearTimeout(id);
  }, [text, auto, onSearch]);

  return (
    <form onSubmit={submit} className="flex items-center gap-2 mb-6 max-w-[80%] mx-auto">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="pikachu, charmander..."
        className="flex-1 px-3 py-2 border rounded"
      />
      <button type="submit" className="px-3 py-2 border rounded">
        Buscar
      </button>
      <button
        type="button"
        className="px-3 py-2 border rounded"
        onClick={() => {
          setText("");
          onSearch(null);     // limpa os detalhes
        }}
      >
        Limpar
      </button>
    </form>
  );
};
