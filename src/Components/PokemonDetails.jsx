import { useEffect, useState } from "react";

export const PokemonDetails = ({ name, onClose }) => {
  const [poke, setPoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!res.ok) throw new Error("Não achei esse pokémon.");
        const data = await res.json();
        if (!cancelled) setPoke(data);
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
  }, [name]);

  if (loading) return <p>Carregando detalhes...</p>;
  if (error) return <p>{error}</p>;
  if (!poke) return null;

  const sprite =  poke?.sprites?.other?.['official-artwork']?.front_default
  const tipos = poke.types?.map((t) => t.type.name).join("");
  const stats = poke.stats
    ?.map((s) => `${s.stat.name}: ${s.base_stat}`)
    .join("");
  const alturaM = (poke.height ?? 0) / 10; // dm -> m
  const pesoKg = (poke.weight ?? 0) / 10;
  return (
    <section className="flex flex-col items-center justify-center gap-5 my-10 text-white">
      <div className="flex flex-col items-center gap-5 p-5 border rounded-lg bg-[#95D9C3] min-w-[300px] w-full">
        {sprite && <img src={sprite} alt={poke.name} width={250} height={250} />}
        <div className="w-full px-6">
          <h2 className="text-2xl text-center capitalize">{poke.name}</h2>
          <div className="flex flex-row justify-center gap-1 text-center">
            {poke.types?.map((t, idx) => (
              <p
                key={idx}
                className="px-2 py-1 capitalize text-[#5C6F68] rounded"
              >
                {t.type.name}
              </p>
            ))}
          </div>
          <p className="mb-6">
            <b className="text-[#5C6F68]">Status:</b>
            <div className="flex flex-row gap-1 box-stats">
              {poke.stats?.map((s) => (
                <span key={s.stat.name} className="pr-2">
                  {s.stat.name}: {s.base_stat}
                </span>
              ))}
            </div>
          </p>
          <p className="flex flex-row gap-2">
            <span>Altura: {alturaM}</span>
            |
            <span>Peso: {pesoKg} kg</span>
          </p>
        </div>
      </div>
      <button onClick={onClose}>Fechar</button>
    </section>
  );
};
