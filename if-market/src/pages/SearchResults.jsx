import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import CategoriesBar from "../components/product/CategoriesBar.jsx";
import ProductCard from "../components/product/ProductCard.jsx";
import "../styles/home.css";

export default function SearchResults() {
    const location = useLocation();
    const navigate = useNavigate();

    // se vier paginado, pega content; senão pega direto
    const resultados = location.state?.resultados?.content || location.state?.resultados || [];
    const busca = location.state?.busca;

    if (!resultados || resultados.length === 0) {
        return (
            <>
                <Navbar />
                <CategoriesBar isAdmin={false} />
                <div className="home-container">
                    <h2>⚠ Nenhuma busca encontrada</h2>
                    <button onClick={() => navigate("/home")}>Voltar</button>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <CategoriesBar isAdmin={false} />

            <div className="home-container">
                <h2>
                    Resultados para: <strong>{busca}</strong> ({resultados.length})
                </h2>

                <div className="products-grid">
                    {resultados.map((item) => {
                        const produtoFormatado = {
                            id: item.idItem || item.id,
                            titulo: item.nome || item.titulo,
                            descricao: item.descricao,
                            valor: item.valor || item.preco,
                            disponivelTroca: item.disponivelTroca,
                            localizacao: item.cidade,
                            fotos: item.fotos || [] // 🔑 garante array
                        };

                        return (
                            <ProductCard
                                key={produtoFormatado.id}
                                produto={produtoFormatado}
                                role={"ALUNO"} // ou ADMINISTRADOR, conforme login
                            />
                        );
                    })}
                </div>
            </div>
        </>
    );
}