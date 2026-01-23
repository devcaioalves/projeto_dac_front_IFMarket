import { useState } from "react";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";
import { FaRegHandshake, FaWhatsapp, FaTrash } from "react-icons/fa";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { api } from "../../services/api.js";
import { toast } from "react-toastify";
import ModalExcluir from "./modal/ModalExcluir";
import ModalProporTroca from "./modal/ModalProporTroca";

export default function ProductCard({
                                        produto,
                                        role,
                                        usuario,
                                        meusItens,
                                        onDeleteSuccess
                                    }) {
    const [fotoAtual, setFotoAtual] = useState(0);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [openTrocaModal, setOpenTrocaModal] = useState(false);

    const fotos = produto.fotos || [];

    function abrirWhatsapp(numero) {
        const telefone = numero.replace(/\D/g, "");
        const mensagem = `Olá! Tenho interesse no anúncio "${produto.titulo}". Valor: R$ ${produto.valor}.`;
        window.open(
            `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`,
            "_blank"
        );
    }

    async function buscarContato() {
        try {
            const { data } = await api.get(
                `/br/com/ifmarket/usermanagent/v1/buscar-usuario/${produto.usuarioId}`
            );
            if (!data.telefone) {
                toast.error("Telefone não disponível");
                return;
            }
            abrirWhatsapp(data.telefone);
        } catch {
            toast.error("Erro ao buscar vendedor");
        }
    }

    async function confirmarExclusao(motivo) {
        try {
            await api.delete(`/br/com/ifmarket/itemmanagent/v1/deleta-item/${produto.id}`, {
                data: { motivo },
            });
            toast.success("Anúncio excluído");
            onDeleteSuccess?.();
            setOpenDeleteModal(false);
        } catch {
            toast.error("Erro ao excluir anúncio");
        }
    }

    return (
        <>
            <div className="product-card">
                <div className="product-image">
                    {fotos.length > 0 ? (
                        <>
                            <img
                                src={fotos[fotoAtual].caminhoArquivo}
                                className="product-img"
                            />
                            {fotos.length > 1 && (
                                <>
                                    <button
                                        className="arrow left"
                                        onClick={() =>
                                            setFotoAtual(
                                                (fotoAtual - 1 + fotos.length) %
                                                fotos.length
                                            )
                                        }
                                    >
                                        <FaChevronLeft />
                                    </button>
                                    <button
                                        className="arrow right"
                                        onClick={() =>
                                            setFotoAtual(
                                                (fotoAtual + 1) % fotos.length
                                            )
                                        }
                                    >
                                        <FaChevronRight />
                                    </button>
                                </>
                            )}
                        </>
                    ) : (
                        <span>Sem imagem</span>
                    )}
                </div>

                <div className="product-info">
                    <h3>{produto.titulo}</h3>

                    <div className="location">
                        {produto.localizacao} <FaLocationDot />
                    </div>

                    <p>{produto.descricao}</p>
                    <p className="price">R$ {produto.valor}</p>

                    <div
                        className={
                            produto.disponivelTroca ? "trade-green" : "trade-red"
                        }
                    >
                        Troca{" "}
                        {produto.disponivelTroca ? (
                            <AiOutlineLike />
                        ) : (
                            <AiOutlineDislike />
                        )}
                    </div>

                    {role === "ADMINISTRADOR" ? (
                        <button
                            className="btn-mini-center btn-red"
                            onClick={() => setOpenDeleteModal(true)}
                        >
                            Excluir <FaTrash />
                        </button>
                    ) : (
                        <>
                            <button
                                className="btn-mini btn-green"
                                onClick={buscarContato}
                            >
                                Comprar <FaWhatsapp />
                            </button>

                            <button
                                className={`btn-mini ${
                                    produto.disponivelTroca
                                        ? "btn-blue"
                                        : "btn-disabled"
                                }`}
                                disabled={!produto.disponivelTroca}
                                onClick={() => setOpenTrocaModal(true)}
                            >
                                Propor troca <FaRegHandshake />
                            </button>
                        </>
                    )}
                </div>
            </div>

            {openDeleteModal && (
                <ModalExcluir
                    onClose={() => setOpenDeleteModal(false)}
                    onConfirm={confirmarExclusao}
                />
            )}

            {openTrocaModal && (
                <ModalProporTroca
                    onClose={() => setOpenTrocaModal(false)}
                    meusItens={meusItens}
                    itemAnuncio={produto}
                    usuario={usuario}
                />
            )}
        </>
    );
}
