import React, { useState } from "react";
import { toast } from "react-toastify";
import { api } from "../../../services/api.js";
import "../../../styles/modal.css";

export default function ModalProporTroca({ onClose, meusItens, itemAnuncio, usuario }) {
    const [itemSelecionado, setItemSelecionado] = useState(null);
    const [valorDiferenca, setValorDiferenca] = useState(0);

    async function confirmar() {
        if (!itemSelecionado) {
            toast.error("Selecione um item seu para ofertar");
            return;
        }

        const proposta = {
            itemOfertante: itemSelecionado.id,
            itemDestino: itemAnuncio.id,
            usuarioOfertante: usuario.idUsuario,
            usuarioDestino: itemAnuncio.usuarioId,
            valorDiferenca: Number(valorDiferenca) || 0
        };

        try {
            const { data } = await api.post(
                "/br/com/ifmarket/propostamanagent/v1/criar-proposta",
                proposta
            );
            toast.success("Proposta enviada com sucesso!");
            onClose();
        } catch (err) {
            toast.error("Erro ao enviar proposta");
            console.error(err);
        }
    }

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <h2>Propor Troca</h2>
                <select
                    value={itemSelecionado?.id || ""}
                    onChange={(e) =>
                        setItemSelecionado(meusItens.find((i) => i.id === Number(e.target.value)))
                    }
                >
                    <option key="default" value="">Selecione...</option>
                    {meusItens
                        .filter((i) => i.id !== itemAnuncio.id)
                        .map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.titulo} — R$ {item.valor}
                            </option>
                        ))}
                </select>

                <input
                    type="number"
                    value={valorDiferenca}
                    onChange={(e) => setValorDiferenca(e.target.value)}
                />

                <div className="modal-actions">
                    <button onClick={confirmar}>Enviar Proposta</button>
                    <button onClick={onClose}>Cancelar</button>
                </div>
            </div>
        </div>
    );
}