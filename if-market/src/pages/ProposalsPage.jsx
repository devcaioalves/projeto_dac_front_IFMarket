import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/proposals.css";

export default function ProposalsPage() {
  const [selectedTab, setSelectedTab] = useState("received");

  const [received, setReceived] = useState([
    {
      id: 1,
      anuncioDoUsuario: "Notebook Dell",
      ofertanteNome: "João Silva",
      itemOferecido: "iPhone 11",
      valorDiferenca: "R$ 200",
      dataProposta: "10/11/2024",
      whatsapp: "55999999999",
    },
    {
      id: 2,
      anuncioDoUsuario: "Fone JBL",
      ofertanteNome: "Maria Gomes",
      itemOferecido: "Teclado Logitech",
      valorDiferenca: "R$ 50",
      dataProposta: "12/11/2024",
      whatsapp: "558899999999",
    },
  ]);

  const [sent] = useState([
    {
      id: 1,
      item: "Cadeira Gamer",
      status: "pendente",
    },
    {
      id: 2,
      item: "Mouse Logitech",
      status: "respondida",
    },
  ]);

  function aceitarProposta(prop) {
    const msg = `Olá ${prop.ofertanteNome}! Aceito sua proposta referente ao meu item "${prop.anuncioDoUsuario}".`;

    window.open(
      `https://wa.me/${prop.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );

    setReceived((prev) => prev.filter((p) => p.id !== prop.id));
  }

  function recusarProposta(id) {
    setReceived((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <>
      <Navbar />

      <div className="settings-container">
        <aside className="settings-sidebar">
          <button
            className={
              selectedTab === "received" ? "side-btn active" : "side-btn"
            }
            onClick={() => setSelectedTab("received")}
          >
            Propostas Recebidas
          </button>

          <button
            className={selectedTab === "sent" ? "side-btn active" : "side-btn"}
            onClick={() => setSelectedTab("sent")}
          >
            Propostas Enviadas
          </button>
        </aside>

        <main className="settings-content">
          {selectedTab === "received" && (
            <ReceivedProposals
              received={received}
              aceitarProposta={aceitarProposta}
              recusarProposta={recusarProposta}
            />
          )}

          {selectedTab === "sent" && <SentProposals sent={sent} />}
        </main>
      </div>
    </>
  );
}

function ReceivedProposals({ received, aceitarProposta, recusarProposta }) {
  return (
    <div className="content-box">
      <h2>Propostas Recebidas</h2>

      {received.length === 0 && <p>Nenhuma proposta recebida.</p>}

      {received.map((p) => (
        <div key={p.id} className="proposal-item">
          <div className="proposal-info">
            <p>
              <strong>Seu Anúncio:</strong> {p.anuncioDoUsuario}
            </p>
            <p>
              <strong>Ofertante:</strong> {p.ofertanteNome}
            </p>
            <p>
              <strong>Item Oferecido:</strong> {p.itemOferecido}
            </p>
            <p>
              <strong>Diferença:</strong> {p.valorDiferenca}
            </p>
            <p>
              <strong>Data da Proposta:</strong> {p.dataProposta}
            </p>
          </div>

          <div className="proposal-actions">
            <button className="accept-btn" onClick={() => aceitarProposta(p)}>
              Aceitar
            </button>
            <button className="deny-btn" onClick={() => recusarProposta(p.id)}>
              Recusar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function SentProposals({ sent }) {
  return (
    <div className="content-box">
      <h2>Propostas Enviadas</h2>

      {sent.map((p) => (
        <div key={p.id} className="proposal-item">
          <div className="proposal-info">
            <p>
              <strong>Item:</strong> {p.item}
            </p>
          </div>

          <button
            disabled={p.status !== "pendente"}
            className={
              p.status === "pendente" ? "sent-pending" : "sent-disabled"
            }
          >
            {p.status === "pendente" ? "Aguardando resposta" : "Respondida"}
          </button>
        </div>
      ))}
    </div>
  );
}
