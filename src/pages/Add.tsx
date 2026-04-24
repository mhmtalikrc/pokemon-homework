import { useState } from "react";
import { api } from "../api/axios";
import type { Page } from "../App";
import type { Pokemon, PokemonType } from "../types/Pokemon";

type Props = {
  setPage: (page: Page) => void;
};

const Add = ({ setPage }: Props) => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [type, setType] = useState<PokemonType>("Elektrik");
  const [message, setMessage] = useState("");

  const handleSave = () => {
    if (!name || !image || !type) {
      setMessage("Lütfen tüm alanları doldurun.");
      return;
    }

    api
      .post<Pokemon>("/pokemons", { name, image, type })
      .then(() => {
        setName("");
        setImage("");
        setType("Elektrik");
        setMessage("Pokemon başarıyla eklendi.");
        setTimeout(() => setPage("list"), 700);
      })
      .catch(() => setMessage("Pokemon eklenirken hata oluştu."));
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-2xl">Yeni Pokemon Ekle</h1>

          <label className="form-control">
            <span className="label-text mb-1">Ad</span>
            <input
              className="input input-bordered"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Pikachu"
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-1">Görsel URL</span>
            <input
              className="input input-bordered"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-1">Güç Tipi</span>
            <select
              className="select select-bordered"
              value={type}
              onChange={(e) => setType(e.target.value as PokemonType)}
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
              Kaydet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Add;
