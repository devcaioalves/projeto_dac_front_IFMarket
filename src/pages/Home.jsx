import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import Navbar from "../components/layout/Navbar";
import ProductCard from "../components/product/ProductCard";
import CategoriesBar from "../components/product/CategoriesBar";

import { fetchItems, fetchUserItems } from "../services/itemService";
import { useAuth } from "../context/AuthContext";

import "../styles/home.css";

const ITEMS_PER_PAGE = 12;

export default function Home() {
    const { user } = useAuth();

    const [products, setProducts] = useState([]);
    const [myItems, setMyItems] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) return;

        async function loadMyItems() {
            try {
                const page = await fetchUserItems(user.id);

                const formatted = page.content.map((item) => ({
                    id: item.idItem,
                    titulo: item.titulo,
                    valor: item.valor,
                    cidade: item.cidade,
                    fotos: item.fotos || []
                }));

                setMyItems(formatted);
            } catch {
                toast.error("Erro ao carregar seus itens");
            }
        }

        loadMyItems();
    }, [user]);

    useEffect(() => {
        loadProducts();
    }, [currentPage, selectedCategory]);

    async function loadProducts() {
        try {
            setLoading(true);

            const params = {
                page: currentPage,
                size: ITEMS_PER_PAGE,
                sort: "titulo",
                ...(selectedCategory && { categoriaId: selectedCategory })
            };

            const page = await fetchItems(params);

            const formatted = page.content.map((item) => ({
                id: item.idItem,
                titulo: item.titulo,
                descricao: item.descricao,
                valor: item.valor,
                disponivelTroca: item.disponivelTroca,
                localizacao: item.cidade,
                fotos: item.fotos || [],
                usuarioId: item.usuarioId,
                categoriaId: item.categoriaId
            }));

            setProducts(formatted);
            setTotalPages(page.totalPages);
        } catch {
            toast.error("Erro ao carregar anúncios");
        } finally {
            setLoading(false);
        }
    }

    if (!user) {
        return <p>Você precisa estar logado para acessar os anúncios.</p>;
    }

    return (
        <>
            <Navbar />

            <CategoriesBar
                onCategoriaSelecionada={(id) => {
                    setSelectedCategory(id);
                    setCurrentPage(0);
                }}
            />

            <div className="products-container">
                {loading ? (
                    <p style={{ opacity: 0.6 }}>Carregando anúncios...</p>
                ) : products.length === 0 ? (
                    <p style={{ opacity: 0.6 }}>Nenhum anúncio encontrado</p>
                ) : (
                    products.map((product) => (
                        <ProductCard
                            key={product.id}
                            produto={product}
                            role={user.role}
                            usuario={user}
                            meusItens={myItems}
                            onDeleteSuccess={loadProducts}
                        />
                    ))
                )}
            </div>

            <div className="pagination-container">
                <button
                    className="page-btn"
                    disabled={currentPage === 0}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                    ◀
                </button>

                {Array.from({ length: Math.max(totalPages, 1) }).map((_, index) => (
                    <button
                        key={index}
                        className={`page-number ${
                            index === currentPage ? "active" : ""
                        }`}
                        onClick={() => setCurrentPage(index)}
                    >
                        {index + 1}
                    </button>
                ))}

                <button
                    className="page-btn"
                    disabled={currentPage >= totalPages - 1}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                    ▶
                </button>
            </div>
        </>
    );
}
