import React, { useState } from "react";
import "../../../styles/modal.css";

export default function ModalExcluir({ onClose, onConfirm }) {
    const [motivo, setMotivo] = useState("");

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <h2>Excluir anúncio</h2>
                <textarea
                    placeholder="Informe o motivo"
                    value={motivo}
                    onChange={(e) => setMotivo(e.target.value)}
                />
                <div className="modal-actions">
                    <button onClick={() => onConfirm(motivo)}>Confirmar</button>
                    <button onClick={onClose}>Cancelar</button>
                </div>
            </div>
        </div>
    );
}