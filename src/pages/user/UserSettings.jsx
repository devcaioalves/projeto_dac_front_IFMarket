import { useState, useEffect } from "react";
import Navbar from "../../components/layout/Navbar.jsx";
import "../../styles/user-settings.css";
import { useAuth } from "../../context/AuthContext.jsx";
import { api } from "../../services/api.js";
import { toast } from "react-toastify";

export default function UserSettings() {
    const [selected, setSelected] = useState("info");
    const { user } = useAuth();

    return (
        <>
            <Navbar />
            <div className="settings-container">
                <aside className="settings-sidebar">
                    <SideButton
                        active={selected === "info"}
                        onClick={() => setSelected("info")}
                        label="Minhas Informações"
                    />

                    {user && user.role !== "ADMINISTRADOR" && (
                        <SideButton
                            active={selected === "ads"}
                            onClick={() => setSelected("ads")}
                            label="Meus Anúncios"
                        />
                    )}
                </aside>

                <main className="settings-content">
                    {selected === "info" && <UserInfoForm />}
                    {selected === "ads" &&
                        user &&
                        user.role !== "ADMINISTRADOR" && <UserAds />}
                </main>
            </div>
        </>
    );
}

/* =======================
   COMPONENTES AUXILIARES
======================= */

function SideButton({ active, onClick, label }) {
    return (
        <button
            className={`side-btn ${active ? "active" : ""}`}
            onClick={onClick}
        >
            {label}
        </button>
    );
}

function UserInfoForm() {
    const { user } = useAuth();
    const [form, setForm] = useState({
        novoNome: user?.nome || "",
        novoEmail: user?.email || "",
        novoTelefone: user?.telefone || "",
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            await api.put(`/br/com/ifmarket/usermanagent/v1/atualizar-usuario/${user.idUsuario}`, form);
            toast.success("Informações atualizadas!");
        } catch {
            toast.error("Erro ao atualizar informações.");
        }
    }

    return (
        <form className="content-box" onSubmit={handleSubmit}>
            <h2>
                Alterar Informações{" "}
                {user?.role === "ADMINISTRADOR" && (
                    <span className="admin-badge">Admin</span>
                )}
            </h2>

            <label>Nome</label>
            <input
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Seu nome"
            />

            <label>E-mail</label>
            <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@if.com"
            />

            <label>Telefone</label>
            <input
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
            />

            <button type="submit" className="save-btn">
                Salvar Alterações
            </button>
        </form>
    );
}

function UserAds() {
    const { user } = useAuth();
    const [ads, setAds] = useState([]);
    const [editingAd, setEditingAd] = useState(null);

    useEffect(() => {
        async function fetchAds() {
            try {
                const { data } = await api.get(
                    `/br/com/ifmarket/itemmanagent/v1/buscar-todos-itens-usuario/${user.idUsuario}`
                );
                setAds(data.content || []);
            } catch {
                toast.error("Erro ao carregar anúncios.");
            }
        }
        fetchAds();
    }, [user]);

    async function salvarEdicao() {
        try {
            const dto = {
                novoTitulo: editingAd.titulo,
                novaDescricao: editingAd.descricao,
                novoValor: editingAd.valor,
                novaCidade: editingAd.cidade,
                novaDisponibilidadeTroca: editingAd.disponibilidadeTroca,
                novaCategoriaId: editingAd.categoriaId,
            };

            await api.put(
                `/br/com/ifmarket/itemmanagent/v1/atualizar-item/${editingAd.idItem}`,
                dto
            );

            toast.success("Anúncio atualizado!");
            setAds((prev) =>
                prev.map((ad) => (ad.id === editingAd.id ? editingAd : ad))
            );
            setEditingAd(null);
        } catch {
            toast.error("Erro ao atualizar anúncio.");
        }
    }

    async function excluirAd() {
        try {
            await api.delete(
                `/br/com/ifmarket/itemmanagent/v1/deleta-item/${editingAd.idItem}`
            );
            toast.success("Anúncio excluído!");
            setAds((prev) => prev.filter((ad) => ad.idItem !== editingAd.idItem));
            setEditingAd(null);
        } catch {
            toast.error("Erro ao excluir anúncio.");
        }
    }

    return (
        <div className="content-box">
            <h2>Meus Anúncios</h2>

            {ads.length === 0 && <p>Nenhum anúncio cadastrado.</p>}

            {ads.map((ad) => (
                <div key={ad.id} className="ad-item">
                    <div className="ad-info">
                        <p className="ad-title">{ad.titulo}</p>
                        <p className="ad-price">R$ {ad.valor}</p>
                    </div>
                    <button
                        className="edit-ad-btn"
                        onClick={() => setEditingAd(ad)}
                    >
                        Editar
                    </button>
                </div>
            ))}

            {editingAd && (
                <div className="modal-overlay">
                    <div className="modal-card">
                        <h2>Editar Anúncio</h2>

                        <label>Título</label>
                        <input
                            value={editingAd.titulo}
                            onChange={(e) =>
                                setEditingAd({ ...editingAd, titulo: e.target.value })
                            }
                        />

                        <label>Descrição</label>
                        <textarea
                            value={editingAd.descricao || ""}
                            onChange={(e) =>
                                setEditingAd({ ...editingAd, descricao: e.target.value })
                            }
                        />

                        <label>Valor</label>
                        <input
                            type="number"
                            value={editingAd.valor}
                            onChange={(e) =>
                                setEditingAd({ ...editingAd, valor: Number(e.target.value) })
                            }
                        />

                        <label>Cidade</label>
                        <input
                            value={editingAd.cidade || ""}
                            onChange={(e) =>
                                setEditingAd({ ...editingAd, cidade: e.target.value })
                            }
                        />

                        <label>Disponível para troca</label>
                        <select
                            value={editingAd.disponibilidadeTroca ? "true" : "false"}
                            onChange={(e) =>
                                setEditingAd({
                                    ...editingAd,
                                    disponibilidadeTroca: e.target.value === "true",
                                })
                            }
                        >
                            <option value="true">Sim</option>
                            <option value="false">Não</option>
                        </select>

                        <div className="modal-actions">
                            <button className="save-btn-btn" onClick={salvarEdicao}>Salvar</button>
                            <button className="delete-btn" onClick={excluirAd}>
                                Excluir
                            </button>
                            <button className="cancel-btn" onClick={() => setEditingAd(null)}>Cancelar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}