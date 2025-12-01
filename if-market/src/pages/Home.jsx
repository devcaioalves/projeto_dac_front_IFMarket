import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import CategoriesBar from "../components/CategoriesBar";
import "../styles/home.css";

export default function Home() {
  const [produtos, setProdutos] = useState([]);

  const [paginaAtual, setPaginaAtual] = useState(1);
  const itensPorPagina = 4;

  useEffect(() => {
    const lista = [
      {
        id: 1,
        titulo: "Notebook Dell",
        descricao: "Note novo",
        valor: 2200.0,
        disponivelTroca: true,
        categoria: "Eletrônicos",
        localizacao: "São Paulo - SP",
        fotos: "",
      },
      {
        id: 2,
        titulo: "Violão Yamaha",
        descricao: "Violão seminovo",
        valor: 650.99,
        disponivelTroca: true,
        categoria: "Instrumentos",
        localizacao: "Campinas - SP",
        fotos: "",
      },
      {
        id: 3,
        titulo: "Calculadora Científica",
        descricao: "Casio original",
        valor: 40.5,
        disponivelTroca: false,
        categoria: "Escolar",
        localizacao: "Rio de Janeiro - RJ",
        fotos: "",
      },
      {
        id: 4,
        titulo: "Camisa Ifpb2025",
        descricao: "Não uso",
        valor: 40.5,
        disponivelTroca: true,
        categoria: "Escolar",
        localizacao: "Monteiro - PB",
        fotos: "",
      },
      {
        id: 5,
        titulo: "Fone Havit",
        descricao: "Na caixa sem uso",
        valor: 240.5,
        disponivelTroca: false,
        categoria: "Eletrônicos",
        localizacao: "Rio de Janeiro - RJ",
        fotos: "",
      },
    ];

    setProdutos(lista);
  }, []);

  const indiceInicial = (paginaAtual - 1) * itensPorPagina;
  const indiceFinal = indiceInicial + itensPorPagina;

  const produtosPaginados = produtos.slice(indiceInicial, indiceFinal);
  const totalPaginas = Math.ceil(produtos.length / itensPorPagina);

  return (
    <>
      <Navbar />
      <CategoriesBar />

      <div className="products-container">
        {produtosPaginados.map((p) => (
          <ProductCard key={p.id} produto={p} />
        ))}
      </div>

      <div className="pagination-container">
        <button
          className="page-btn"
          disabled={paginaAtual === 1}
          onClick={() => setPaginaAtual(paginaAtual - 1)}
        >
          ◀
        </button>

        {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            className={`page-number ${num === paginaAtual ? "active" : ""}`}
            onClick={() => setPaginaAtual(num)}
          >
            {num}
          </button>
        ))}

        <button
          className="page-btn"
          disabled={paginaAtual === totalPaginas}
          onClick={() => setPaginaAtual(paginaAtual + 1)}
        >
          ▶
        </button>
      </div>
    </>
  );
}
