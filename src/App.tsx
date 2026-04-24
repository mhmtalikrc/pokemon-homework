import { useState } from "react";
import Add from "./pages/Add";
import Delete from "./pages/Delete";
import List from "./pages/List";
import Update from "./pages/Update";

export type Page = "add" | "delete" | "list" | "update";

const App = () => {
  const [page, setPage] = useState<Page>("list");
  const [pokemonId, setPokemonId] = useState("");

  const buttonClass = (activePage: Page) =>
    page === activePage ? "btn btn-primary" : "btn btn-ghost";

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-sm px-6">
        <div className="flex-1">
          <button className="btn btn-ghost text-xl" onClick={() => setPage("list")}>
            daisyUI Pokemon
          </button>
        </div>
        <div className="flex gap-2">
          <button className={buttonClass("list")} onClick={() => setPage("list")}>
            List
          </button>
          <button className={buttonClass("add")} onClick={() => setPage("add")}>
            Add
          </button>
          <button className={buttonClass("delete")} onClick={() => setPage("delete")}>
            Delete
          </button>
          <button className={buttonClass("update")} onClick={() => setPage("update")}>
            Update
          </button>
        </div>
      </div>

      <main className="container mx-auto p-6">
        {page === "list" && <List setPage={setPage} setPokemonId={setPokemonId} />}
        {page === "add" && <Add setPage={setPage} />}
        {page === "delete" && <Delete pokemonId={pokemonId} setPage={setPage} />}
        {page === "update" && <Update pokemonId={pokemonId} setPage={setPage} />}
      </main>
    </div>
  );
};

export default App;
