import { useEffect, useState } from "react";

export const PokemonList = ({ page, pageSize = 20, onPick }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const offset = (page - 1) * pageSize;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${pageSize}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Falha ao buscar a lista.");
        const data = await res.json();
        if (!cancelled) setItems(data.results);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [offset, pageSize]);

  return (
    <ul className="flex flex-wrap justify-center gap-5 px-10 mb-10">
      {items.map((p) => (
        <li
          key={p.name}
          onClick={() => onPick(p.name)}
          title="Clique para ver detalhes"
          className="p-5 text-white capitalize transition cursor-pointer"
        >
          <p>{p.name}</p>
        </li>
      ))}
    </ul>
  );
  
};
