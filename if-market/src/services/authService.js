import { api } from "./api";

export async function loginRequest(credentials) {
    const { data } = await api.post(
        "/br/com/ifmarket/usermanagent/v1/login",
        credentials
    );

    return data;
}
