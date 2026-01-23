import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import "../../styles/proposals.css";
import { toast } from "react-toastify";

import {
    buscarPropostasRecebidas,
    buscarPropostasEnviadas,
    atualizarProposta,
    deletarProposta,
} from "../../services/propostaService";

import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";

export default function ProposalsPage() {
    const { user } = useAuth();

    const [selectedTab, setSelectedTab] = useState("received");
    const [received, setReceived] = useState([]);
    const [sent, setSent] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) return;
        carregarPropostas();
    }, [user]);

    async function carregarPropostas() {
        try {
            setLoading(true);
            const [recebidas, enviadas] = await Promise.all([
                buscarPropostasRecebidas(user.idUsuario),
                buscarPropostasEnviadas(user.idUsuario),
            ]);
            setReceived(recebidas || []);
            setSent(enviadas || []);
        } catch {
            toast.error("Erro ao carregar propostas");
        } finally {
            setLoading(false);
        }
    }

    async function aceitarProposta(proposta) {
        try {
            await atualizarProposta(proposta.idProposta, {
                novoStatus: "ACEITA",
            });
            toast.success("Proposta aceita!");
            setReceived((prev) =>
                prev.filter((p) => p.idProposta !== proposta.idProposta)
            );

            // buscar telefone do ofertante
            const { data: usuario } = await api.get(
                `/br/com/ifmarket/usermanagent/v1/buscar-usuario/${proposta.usuarioOfertanteId}`
            );

            if (usuario?.telefone) {
                const msg = `Olá! Aceitei sua proposta referente ao item "${proposta.itemDestinoTitulo}".`;
                window.open(
                    `https://wa.me/${usuario.telefone}?text=${encodeURIComponent(msg)}`,
                    "_blank"
                );
            }
        } catch {
            toast.error("Erro ao aceitar proposta");
        }
    }

    async function recusarProposta(id) {
        try {
            await atualizarProposta(id, { novoStatus: "RECUSADA" });
            toast.info("Proposta recusada");
            setReceived((prev) => prev.filter((p) => p.idProposta !== id));
        } catch {
            toast.error("Erro ao recusar proposta");
        }
    }

    async function excluirProposta(id, tipo) {
        try {
            await deletarProposta(id);
            toast.success("Proposta excluída");
            if (tipo === "received") {
                setReceived((prev) => prev.filter((p) => p.idProposta !== id));
            } else {
                setSent((prev) => prev.filter((p) => p.idProposta !== id));
            }
        } catch {
            toast.error("Erro ao excluir proposta");
        }
    }

    if (!user) {
        return <p>Você precisa estar logado para ver as propostas.</p>;
    }

    return (
        <>
            <Navbar />
            <div className="settings-container">
                <aside className="settings-sidebar">
                    <button
                        className={`side-btn ${selectedTab === "received" ? "active" : ""}`}
                        onClick={() => setSelectedTab("received")}
                    >
                        Propostas Recebidas
                    </button>
                    <button
                        className={`side-btn ${selectedTab === "sent" ? "active" : ""}`}
                        onClick={() => setSelectedTab("sent")}
                    >
                        Propostas Enviadas
                    </button>
                </aside>

                <main className="settings-content">
                    {loading ? (
                        <p>Carregando propostas...</p>
                    ) : selectedTab === "received" ? (
                        <ReceivedProposals
                            received={received}
                            aceitarProposta={aceitarProposta}
                            recusarProposta={recusarProposta}
                            excluirProposta={excluirProposta}
                        />
                    ) : (
                        <SentProposals sent={sent} excluirProposta={excluirProposta} />
                    )}
                </main>
            </div>
        </>
    );
}

/* ---------- SUBCOMPONENTES ---------- */

function ReceivedProposals({
                               received,
                               aceitarProposta,
                               recusarProposta,
                               excluirProposta,
                           }) {
    if (received.length === 0) {
        return <p>Nenhuma proposta recebida.</p>;
    }

    return received.map((p) => (
        <div key={p.idProposta} className="proposal-item">
            <div className="proposal-info">
                <p>
                    <strong>Item destino:</strong> {p.itemDestinoTitulo}
                </p>
                <p>
                    <strong>Ofertante:</strong> {p.usuarioOfertanteNome}
                </p>
                <p>
                    <strong>Diferença:</strong> R$ {p.valorDiferenca}
                </p>
                <p>
                    <strong>Status:</strong> {p.status}
                </p>
            </div>

            <div className="proposal-actions">
                <button className="accept-btn" onClick={() => aceitarProposta(p)}>
                    Aceitar
                </button>
                <button
                    className="deny-btn"
                    onClick={() => recusarProposta(p.idProposta)}
                >
                    Recusar
                </button>
                <button
                    className="delete-btn"
                    onClick={() => excluirProposta(p.idProposta, "received")}
                >
                    Excluir
                </button>
            </div>
        </div>
    ));
}

function SentProposals({ sent, excluirProposta }) {
    if (sent.length === 0) {
        return <p>Nenhuma proposta enviada.</p>;
    }

    return sent.map((p) => (
        <div key={p.idProposta} className="proposal-item">
            <div className="proposal-info">
                <p>
                    <strong>Item ofertado:</strong> {p.itemOfertanteTitulo}
                </p>
                <p>
                    <strong>Status:</strong> {p.status}
                </p>
            </div>

            <div className="proposal-actions">
                <button
                    className="delete-btn"
                    onClick={() => excluirProposta(p.idProposta, "sent")}
                >
                    Excluir
                </button>
            </div>
        </div>
    ));
}