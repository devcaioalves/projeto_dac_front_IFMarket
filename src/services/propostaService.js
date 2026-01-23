import { api } from "./api";

/**
 * Busca todas as propostas do sistema
 */
export const buscarTodasPropostas = async () => {
    const { data } = await api.get(
        "/br/com/ifmarket/propostamanagent/v1/buscar-todas-proposta"
    );
    return data?.content || [];
};

/**
 * Propostas recebidas pelo usuário
 */
export const buscarPropostasRecebidas = async (usuarioId) => {
    if (!usuarioId) return [];
    const propostas = await buscarTodasPropostas();
    return propostas.filter(
        (proposta) => proposta.usuarioDestinoId === usuarioId
    );
};

/**
 * Propostas enviadas pelo usuário
 */
export const buscarPropostasEnviadas = async (usuarioId) => {
    if (!usuarioId) return [];
    const propostas = await buscarTodasPropostas();
    return propostas.filter(
        (proposta) => proposta.usuarioOfertanteId === usuarioId
    );
};

/**
 * Atualiza status ou dados da proposta
 */
export const atualizarProposta = async (id, dto) => {
    if (!id) throw new Error("ID da proposta não informado");
    const { data } = await api.put(
        `/br/com/ifmarket/propostamanagent/v1/atualizar-proposta/${id}`,
        dto
    );
    return data;
};

/**
 * Deleta uma proposta
 */
export const deletarProposta = async (id) => {
    if (!id) throw new Error("ID da proposta não informado");
    await api.delete(
        `/br/com/ifmarket/propostamanagent/v1/deleta-proposta/${id}`
    );
};