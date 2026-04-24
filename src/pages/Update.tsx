import { useEffect, useState } from "react";
import { api } from "../api/axios";
import type { Page } from "../App";
import type { Pokemon, PokemonType } from "../types/Pokemon";

type Props = {
  pokemonId: string;
  setPage: (page: Page) => void;
};

const Update = ({ pokemonId, setPage }: Props) => {
  const [pokemon, setPokemon] = useState<Pokemon>({
    id: "",
    name: "",
    image: "",
    type: "Elektrik",
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!pokemonId) {
      setLoading(false);
      return;
    }

    api
      .get<Pokemon>(`/pokemons/${pokemonId}`)
      .then((res) => setPokemon(res.data))
      .catch(() => setMessage("Pokemon bilgileri alınamadı."))
      .finally(() => setLoading(false));
  }, [pokemonId]);

  const handleSave = () => {
    if (!pokemon.name || !pokemon.image || !pokemon.type) {
      setMessage("Lütfen tüm alanları doldurun.");
      return;
    }

    api
      .put<Pokemon>(`/pokemons/${pokemonId}`, pokemon)
      .then(() => {
        setMessage("Pokemon başarıyla güncellendi.");
        setTimeout(() => setPage("list"), 700);
      })
      .catch(() => setMessage("Güncelleme sırasında hata oluştu."));
  };

  if (!pokemonId) {
    return (
      <div className="alert alert-warning">
        Güncellemek için önce listeden bir pokemon seçmelisin.
      </div>
    );
  }

  if (loading) return <div className="text-center text-lg">Yükleniyor...</div>;

  return (
    <div className="mx-auto max-w-xl">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-2xl">Pokemon Güncelle</h1>

          <label className="form-control">
            <span className="label-text mb-1">Ad</span>
            <input
              className="input input-bordered"
              value={pokemon.name}
              onChange={(e) => setPokemon({ ...pokemon, name: e.target.value })}
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-1">Görsel URL</span>
            <input
              className="input input-bordered"
              value={pokemon.image}
              onChange={(e) => setPokemon({ ...pokemon, image: e.target.value })}
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-1">Güç Tipi</span>
            <select
              className="select select-bordered"
              value={pokemon.type}
              onChange={(e) =>
                setPokemon({ ...pokemon, type: e.target.value as PokemonType })
              }
            >
              <option>Elektrik</option>
              <option>Ateş</option>
              <option>Su</option>
              <option>Çimen</option>
              <option>Normal</option>
              <option>Buz</option>
            </select>
          </label>

          {message && <div className="alert alert-info mt-3">{message}</div>}

          <div className="card-actions justify-end mt-4">
            <button className="btn btn-ghost" onClick={() => setPage("list")}>
              Listeye Dön
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Güncelle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Update;
