import { useEffect, useState } from "react";
import { api } from "../api/axios";
import type { Page } from "../App";
import type { Pokemon } from "../types/Pokemon";

type Props = {
  setPage: (page: Page) => void;
  setPokemonId: (id: string) => void;
};

const getBadgeClass = (type: string) => {
  if (type === "Elektrik") return "badge badge-warning";
  if (type === "Ateş") return "badge badge-error";
  if (type === "Su") return "badge badge-info";
  if (type === "Çimen") return "badge badge-success";
  return "badge badge-neutral";
};

const List = ({ setPage, setPokemonId }: Props) => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("Tümü");

  useEffect(() => {
    api
      .get<Pokemon[]>("/pokemons")
      .then((res) => setPokemons(res.data))
      .catch(() => setError("Pokemon listesi alınırken bir hata oluştu."))
      .finally(() => setLoading(false));
  }, []);

  const filteredPokemons = pokemons.filter((pokemon) => {
    const nameMatch = pokemon.name.toLowerCase().includes(search.toLowerCase());
    const typeMatch = selectedType === "Tümü" || pokemon.type === selectedType;
    return nameMatch && typeMatch;
  });

  const goDelete = (id: string) => {
    setPokemonId(id);
    setPage("delete");
  };

  const goUpdate = (id: string) => {
    setPokemonId(id);
    setPage("update");
  };

  if (loading) return <div className="text-center text-lg">Yükleniyor...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">Pokemon Listesi</h1>
        <div className="flex flex-col gap-2 md:flex-row">
          <input
            className="input input-bordered"
            placeholder="Pokemon ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select select-bordered"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option>Tümü</option>
            <option>Elektrik</option>
            <option>Ateş</option>
            <option>Su</option>
            <option>Çimen</option>
            <option>Normal</option>
            <option>Buz</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPokemons.map((pokemon) => (
          <div className="card bg-base-100 shadow-xl" key={pokemon.id}>
            <figure className="bg-base-200 p-6">
              <img className="h-32 w-32 object-contain" src={pokemon.image} alt={pokemon.name} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">
                {pokemon.name}
                <span className={getBadgeClass(pokemon.type)}>{pokemon.type}</span>
              </h2>
              <p>Pokemon güç tipi: {pokemon.type}</p>
              <div className="card-actions justify-end">
                <button className="btn btn-error" onClick={() => goDelete(pokemon.id)}>
                  Sil
                </button>
                <button className="btn btn-primary" onClick={() => goUpdate(pokemon.id)}>
                  Güncelle
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPokemons.length === 0 && (
        <div className="alert alert-warning mt-6">Aradığın kritere uygun pokemon bulunamadı.</div>
      )}
    </div>
  );
};

export default List;
