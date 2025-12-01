import { useLocation, useNavigate } from "react-router-dom";
import "../styles/home.css";

export default function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const resultados = location.state?.resultados;
  const busca = location.state?.busca;

  if (!resultados) {
    return (
      <div className="home-container">
        <h2>⚠ Nenhuma busca encontrada</h2>
        <button onClick={() => navigate("/home")}>Voltar</button>
      </div>
    );
  }

  return (
    <div className="home-container">
      <h2>
        Resultados para: <strong>{busca}</strong> ({resultados.length})
      </h2>

      <div className="products-grid">
        {resultados.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.imageUrl || "/placeholder.png"} alt={p.titulo} />

            <h3>{p.titulo}</h3>
            <p className="desc">{p.descricao}</p>
            <p className="price">R$ {p.preco}</p>

            <button onClick={() => navigate(`/product/${p.id}`)}>
              Ver produto
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
