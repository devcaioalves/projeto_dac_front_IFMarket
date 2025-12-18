import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:8080", // ajuste se sua API rodar em outra porta
    headers: {
        "Content-Type": "application/json",
    },
});
