import { useState } from "react";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa";

export default function CategoriesBar() {
  const [open, setOpen] = useState(false);
  const categorias = [
    "Eletrônicos",
    "Instrumentos",
    "Escolar",
    "Roupas",
    "Acessórios",
    "Moveis",
    "Livros",
    "Jogos",
    "Ferramentas",
    "Cozinha",
    "Esportes",
  ];

  return (
    <div className={`categories-bar ${open ? "open" : ""}`}>
      <div className="categories-left">
        <button
          className="cat-toggle"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!open);
          }}
          aria-expanded={open}
        >
          Categorias {open ? <FaAngleLeft /> : <FaAngleRight />}
        </button>
      </div>

      <div className="categories-panel" onClick={(e) => e.stopPropagation()}>
        <div className="categories-row">
          {categorias.map((c) => (
            <button key={c} className="category-chip">
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
