import "./../styles/navbar.css";
import logo from "../assets/logo02.png";
import {
  FaSearch,
  FaUserCircle,
  FaHandHoldingUsd,
  FaDoorOpen,
} from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuAberto(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function realizarBusca() {
    const termo = busca.trim().toLowerCase();

    if (!termo) return;

    try {
      const response = await fetch("http://localhost:8080/produtos");
      const produtos = await response.json();

      // filtro por inclusão parcial
      const encontrados = produtos.filter((p) =>
        p.titulo.toLowerCase().includes(termo)
      );

      if (encontrados.length === 0) {
        alert("Nenhum produto encontrado com esse nome.");
        return;
      }

      navigate("/search", {
        state: {
          resultados: encontrados,
          busca: termo,
        },
      });

      setBusca("");
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
      alert("Erro ao realizar busca.");
    }
  }

  return (
    <header className="navbar-container">
      <div className="logo-area">
        <img
          src={logo}
          className="logo-img"
          alt="IF Market"
          onClick={() => navigate("/home")}
        />
      </div>

      <div className="search-area">
        <input
          type="text"
          placeholder="Buscar Produtos"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && realizarBusca()}
        />
        <button onClick={realizarBusca}>
          <FaSearch />
        </button>
      </div>

      <div className="actions-area">
        <button
          className="announce-btn"
          onClick={() => navigate("/create-announce")}
        >
          Anunciar <FaHandHoldingUsd />
        </button>

        <FaUserCircle
          className="user-icon"
          onClick={() => setMenuAberto(!menuAberto)}
        />

        {menuAberto && (
          <div className="user-card" ref={menuRef}>
            <button
              className="info-btn"
              onClick={() => navigate("/user-settings")}
            >
              Alterar informações
            </button>

            <button className="info-btn" onClick={() => navigate("/proposals")}>
              Propostas de troca
            </button>

            <button className="exit-btn" onClick={() => navigate("/")}>
              <FaDoorOpen /> Sair
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
