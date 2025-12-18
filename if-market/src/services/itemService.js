import { api } from "./api";

export async function fetchItems(params) {
    const { data } = await api.get(
        "/br/com/ifmarket/itemmanagent/v1/buscar-todos-itens",
        { params }
    );
    return data;
}

export async function fetchUserItems(userId) {
    const { data } = await api.get(
        "/br/com/ifmarket/itemmanagent/v1/buscar-todos-itens",
        { params: { usuarioId: userId } }
    );
    return data;
}
