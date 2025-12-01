import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/create-announce.css";

export default function CreateAnnounce() {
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

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [troca, setTroca] = useState(false);
  const [categoria, setCategoria] = useState("");
  const [fotos, setFotos] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const anuncio = {
      titulo,
      descricao,
      valor,
      disponivelTroca: troca,
      categoria,
      fotos,
    };
    console.log("Anúncio criado:", anuncio);
    alert("Anúncio criado! (simulação)");
  };

  return (
    <>
      <Navbar />

      <div className="announce-container">
        <h1>Criar Anúncio</h1>

        <form className="announce-form" onSubmit={handleSubmit}>
          <label>Título</label>
          <input
            type="text"
            placeholder="Ex: Notebook Dell XPS"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          <label>Descrição</label>
          <textarea
            placeholder="Descreva o item..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />

          <label>Valor (R$)</label>
          <input
            type="number"
            placeholder="Ex: 1200.00"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required
          />

          <label>Disponível para troca</label>
          <div className="switch-container">
            <span>{troca ? "Sim" : "Não"}</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={troca}
                onChange={() => setTroca(!troca)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <label>Categoria</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          >
            <option value="">Selecione uma categoria</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label>Fotos do produto (obrigatório)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setFotos(e.target.files)}
            required
          />

          <button type="submit" className="btn-submit">
            Criar Anúncio
          </button>
        </form>
      </div>
    </>
  );
}
