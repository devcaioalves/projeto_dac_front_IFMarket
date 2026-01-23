import { useState, useEffect } from "react";
import Navbar from "../../components/layout/Navbar";
import "../../styles/create-announce.css";
import { api } from "../../services/api";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";

export default function CreateAnnounce() {
    const { user } = useAuth();

    const [categorias, setCategorias] = useState([]);
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [valor, setValor] = useState("");
    const [cidade, setCidade] = useState("");
    const [troca, setTroca] = useState(false);
    const [categoriaId, setCategoriaId] = useState("");
    const [fotos, setFotos] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        buscarCategorias();
    }, []);

    async function buscarCategorias() {
        try {
            const res = await api.get(
                "/br/com/ifmarket/categoriamanagent/v1/buscar-todas-categorias"
            );
            setCategorias(res.data.content || res.data || []);
        } catch {
            toast.error("Erro ao carregar categorias");
        }
    }

    function handleFotosChange(e) {
        setFotos(Array.from(e.target.files));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!user) {
            toast.error("Usuário não autenticado");
            return;
        }

        if (!titulo || !descricao || !valor || !cidade || !categoriaId) {
            toast.warn("Preencha todos os campos obrigatórios");
            return;
        }

        try {
            setLoading(true);

            // 1️⃣ cria o item
            const itemPayload = {
                titulo,
                descricao,
                valor: Number(valor),
                cidade,
                disponivelTroca: troca,
                usuarioId: user.idUsuario,
                categoriaId: parseInt(categoriaId, 10)
            };

            const { data } = await api.post(
                "/br/com/ifmarket/itemmanagent/v1/criar-item",
                itemPayload
            );

            const itemId = data.idItem;

            // 2️⃣ upload das fotos
            for (const foto of fotos) {
                const formData = new FormData();
                formData.append("arquivo", foto);
                formData.append("itemId", itemId);

                await api.post(
                    "/br/com/ifmarket/fotomanagent/v1/criar-foto",
                    formData,
                    {
                        headers: { "Content-Type": "multipart/form-data" }
                    }
                );
            }

            toast.success("Anúncio criado com sucesso!");

            // reset
            setTitulo("");
            setDescricao("");
            setValor("");
            setCidade("");
            setTroca(false);
            setCategoriaId("");
            setFotos([]);
        } catch (err) {
            console.error(err);
            toast.error("Erro ao criar anúncio");
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Navbar />

            <div className="announce-container">
                <h1>Criar Anúncio</h1>

                <form className="announce-form" onSubmit={handleSubmit}>
                    <label>Título</label>
                    <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />

                    <label>Descrição</label>
                    <textarea
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />

                    <label>Valor (R$)</label>
                    <input
                        type="number"
                        value={valor}
                        onChange={(e) => setValor(e.target.value)}
                    />

                    <label>Cidade</label>
                    <input
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                    />

                    <label>Disponível para troca</label>
                    <label className="switch">
                        <input
                            type="checkbox"
                            checked={troca}
                            onChange={() => setTroca((prev) => !prev)}
                        />
                        <span className="slider"></span>
                    </label>

                    <label>Categoria</label>
                    <select
                        value={categoriaId}
                        onChange={(e) => setCategoriaId(e.target.value)}
                    >
                        <option value="">Selecione</option>
                        {categorias.map((c) => (
                            <option
                                key={c.idCategoria}
                                value={c.idCategoria}
                            >
                                {c.nome}
                            </option>
                        ))}
                    </select>

                    <label>Fotos do item</label>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFotosChange}
                    />

                    <button
                        type="submit"
                        className="btn-submit"
                        disabled={loading}
                    >
                        {loading ? "Criando..." : "Criar Anúncio"}
                    </button>
                </form>
            </div>
        </>
    );
}
