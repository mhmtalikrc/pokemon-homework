export type PokemonType = "Elektrik" | "Ateş" | "Su" | "Çimen" | "Normal" | "Buz";

export type Pokemon = {
  id: string;
  name: string;
  image: string;
  type: PokemonType;
};
