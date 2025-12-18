import { useState, useEffect } from "react";
import { api } from "../../services/api.js";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import {
    FaAngleRight,
    FaAngleLeft,
    FaEdit,
    FaTrash,
    FaPlus
} from "react-icons/fa";

export default function CategoriesBar({ onCategoriaSelecionada }) {
    const { user } = useAuth();
    const isAdmin = user?.role === "ADMINISTRADOR";

    const [open, setOpen] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [categorias, setCategorias] = useState([]);
    const [novaCategoria, setNovaCategoria] = useState("");
    const [categoriaAtiva, setCategoriaAtiva] = useState(null);

    useEffect(() => {
        buscarCategorias();
    }, []);

    async function buscarCategorias() {
        try {
            const { data } = await api.get(
                "/br/com/ifmarket/categoriamanagent/v1/buscar-todas-categorias"
            );

            setCategorias(data.content ?? data);
        } catch {
            toast.error("Erro ao carregar categorias");
        }
    }

    async function adicionarCategoria() {
        if (!novaCategoria.trim()) {
            toast.warn("Digite um nome válido");
            return;
        }

        try {
            await api.post(
                "/br/com/ifmarket/categoriamanagent/v1/criar-categoria",
                { nome: novaCategoria }
            );

            toast.success("Categoria adicionada com sucesso!");
            setNovaCategoria("");
            buscarCategorias();
        } catch {
            toast.error("Erro ao adicionar categoria");
        }
    }

    async function removerCategoria(idCategoria) {
        if (!idCategoria) return;

        try {
            await api.delete(
                `/br/com/ifmarket/categoriamanagent/v1/deleta-categoria/${idCategoria}`
            );

            toast.success("Categoria removida com sucesso!");
            buscarCategorias();
        } catch {
            toast.error("Erro ao remover categoria");
        }
    }

    function selecionarCategoria(idCategoria) {
        setCategoriaAtiva(idCategoria);
        onCategoriaSelecionada?.(idCategoria);
    }

    return (
        <>
            <div className={`categories-bar ${open ? "open" : ""}`}>
                <div className="categories-left">
                    <button
                        className="cat-toggle"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                    >
                        Categorias {open ? <FaAngleLeft /> : <FaAngleRight />}
                    </button>
                </div>

                {isAdmin && (
                    <div className="categories-right">
                        <button
                            className="cat-edit"
                            onClick={() => setShowModal(true)}
                        >
                            <FaEdit /> Editar
                        </button>
                    </div>
                )}

                {open && (
                    <div className="categories-panel">
                        <div className="categories-row">
                            <button
                                className={`category-chip ${categoriaAtiva === null ? "active" : ""}`}
                                onClick={() => selecionarCategoria(null)}
                            >
                                Todas
                            </button>

                            {categorias.map((c) => (
                                <button
                                    key={c.idCategoria}
                                    className={`category-chip ${
                                        categoriaAtiva === c.idCategoria ? "active" : ""
                                    }`}
                                    onClick={() => selecionarCategoria(c.idCategoria)}
                                >
                                    {c.nome}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showModal && (
                <div
                    className="modal-overlay"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="modal-card"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2>Gerenciar Categorias</h2>

                        <div className="modal-list">
                            {categorias.map((c) => (
                                <div key={c.idCategoria} className="modal-item">
                                    <span>{c.nome}</span>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removerCategoria(c.idCategoria)}
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="add-category">
                            <input
                                type="text"
                                value={novaCategoria}
                                onChange={(e) =>
                                    setNovaCategoria(e.target.value)
                                }
                                placeholder="Nova categoria"
                                className="modal-input"
                            />
                            <button
                                onClick={adicionarCategoria}
                                className="confirm-btn"
                            >
                                <FaPlus /> Adicionar
                            </button>
                        </div>

                        <div className="modal-actions">
                            <button
                                className="cancel-btn"
                                onClick={() => setShowModal(false)}
                            >
                                Fechar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
