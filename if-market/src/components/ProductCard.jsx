import { useState, useEffect } from "react";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";
import { FaRegHandshake, FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function ProductCard({ produto }) {
  const [openModal, setOpenModal] = useState(false);
  const [meusItens, setMeusItens] = useState([]);

  useEffect(() => {
    setMeusItens([
      { id: 1, titulo: "Mouse Gamer", preco: 120 },
      { id: 2, titulo: "Teclado Mecânico", preco: 260 },
    ]);
  }, []);

  function enviarProposta(proposta) {
    console.log("Proposta criada:", proposta);
    setOpenModal(false);
  }

  return (
    <>
      <div className="product-card">
        <div className="product-image">
          {produto.fotos ? (
            <img src={produto.imagem} alt={produto.titulo} />
          ) : (
            <span style={{ opacity: 0.5 }}>Sem imagem</span>
          )}
        </div>

        <div className="product-info">
          <h3>{produto.titulo}</h3>

          <div className="location">
            {produto.localizacao} <FaLocationDot />
          </div>

          <p className="description-title">Descrição:</p>
          <div className="description-lines">{produto.descricao}</div>

          <p className="price">R$ {produto.valor}</p>

          <div
            className={produto.disponivelTroca ? "trade-green" : "trade-red"}
          >
            Troca{" "}
            {produto.disponivelTroca ? <AiOutlineLike /> : <AiOutlineDislike />}
          </div>

          <button className="btn-mini btn-green">
            Comprar <FaWhatsapp />
          </button>

          <button
            className={`btn-mini ${
              produto.disponivelTroca ? "btn-blue" : "btn-disabled"
            }`}
            disabled={!produto.disponivelTroca}
            onClick={() => setOpenModal(true)}
          >
            Propor troca <FaRegHandshake />
          </button>
        </div>
      </div>

      {openModal && (
        <ModalProporTroca
          meusItens={meusItens}
          itemAnuncio={produto}
          onClose={() => setOpenModal(false)}
          onConfirm={enviarProposta}
        />
      )}
    </>
  );
}

function ModalProporTroca({ onClose, onConfirm, meusItens, itemAnuncio }) {
  const [itemSelecionado, setItemSelecionado] = useState(null);
  const [valorDiferenca, setValorDiferenca] = useState(0);

  const dataProposta = new Date().toLocaleDateString("pt-BR");

  function confirmar() {
    if (!itemSelecionado) {
      alert("Selecione um item seu para ofertar.");
      return;
    }

    const proposta = {
      anuncioDoUsuario: itemAnuncio.titulo,
      ofertanteNome: "Nome do usuário logado",
      itemOferecido: itemSelecionado.titulo,
      valorDiferenca: valorDiferenca,
      dataProposta: dataProposta,
      whatsapp: "55999999999",
    };

    onConfirm(proposta);
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Propor Troca</h2>

        <p>Escolha um dos seus itens para ofertar:</p>

        <select
          className="modal-select"
          value={itemSelecionado?.id || ""}
          onChange={(e) =>
            setItemSelecionado(
              meusItens.find((i) => i.id === Number(e.target.value))
            )
          }
        >
          <option value="">Selecione...</option>
          {meusItens.map((item) => (
            <option key={item.id} value={item.id}>
              {item.titulo} — R$ {item.preco}
            </option>
          ))}
        </select>

        <label>Valor de diferença (opcional):</label>
        <input
          type="number"
          className="modal-input"
          value={valorDiferenca}
          min={0}
          onChange={(e) => setValorDiferenca(e.target.value)}
        />

        <p style={{ marginTop: "10px", fontSize: "14px" }}>
          Data da proposta: <strong>{dataProposta}</strong>
        </p>

        <div className="modal-actions">
          <button className="confirm-btn" onClick={confirmar}>
            Enviar Proposta
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
