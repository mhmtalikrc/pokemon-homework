import { useEffect, useState } from "react";
import { api } from "../api/axios";
import type { Page } from "../App";
import type { Pokemon } from "../types/Pokemon";

type Props = {
  pokemonId: string;
  setPage: (page: Page) => void;
};

const Delete = ({ pokemonId, setPage }: Props) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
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
      .catch(() => setMessage("Silinecek pokemon bilgisi alınamadı."))
      .finally(() => setLoading(false));
  }, [pokemonId]);

  const handleDelete = () => {
    if (!pokemon) return;

    const result = confirm(`${pokemon.name} silinecek, emin misiniz?`);
    if (!result) return;

    api
      .delete(`/pokemons/${pokemonId}`)
      .then(() => {
        setMessage("Pokemon başarıyla silindi.");
        setTimeout(() => setPage("list"), 700);
      })
      .catch(() => setMessage("Silme sırasında hata oluştu."));
  };

  if (!pokemonId) {
    return <div className="alert alert-warning">Silmek için önce listeden bir pokemon seçmelisin.</div>;
  }

  if (loading) return <div className="text-center text-lg">Yükleniyor...</div>;

  return (
    <div className="mx-auto max-w-xl">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body items-center text-center">
          <h1 className="card-title text-2xl">Pokemon Sil</h1>

          {pokemon && (
            <>
              <img className="h-32 w-32 object-contain" src={pokemon.image} alt={pokemon.name} />
              <p className="text-lg">
                <strong>{pokemon.name}</strong> silinecek, emin misiniz?
              </p>
              <div className="badge badge-outline">{pokemon.type}</div>
            </>
          )}

          {message && <div className="alert alert-info mt-3">{message}</div>}

          <div className="card-actions justify-end mt-4">
            <button className="btn btn-ghost" onClick={() => setPage("list")}>
              Vazgeç
            </button>
            <button className="btn btn-error" onClick={handleDelete}>
              Evet, Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delete;
