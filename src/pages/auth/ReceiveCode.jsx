import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/login.css";

export default function ReceiveCode() {
    const [token, setToken] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    // Se o token vier pela URL (ex: /redefinir?token=abc123), já preenche o campo
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const urlToken = params.get("token");
        if (urlToken) {
            setToken(urlToken);
        }
    }, [location]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!token) {
            toast.error("Informe o código recebido.");
            return;
        }

        try {
            const payload = { token };

            const response = await axios.post(
                "http://localhost:8080/br/com/ifmarket/recuperarsenha/v1/validar-token",
                payload
            );

            toast.success(response.data); // "Token válido."
            // Passa o token para a próxima página
            navigate(`/alter-password?token=${token}`);

        } catch (error) {
            if (error.response) {
                toast.error(error.response.data || "Token inválido ou expirado.");
            } else {
                toast.error("Erro de conexão com o servidor.");
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-card-white">
                <h2 className="login-title">Informe o código recebido em seu E-Mail</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Código</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="informe o código"
                            value={token}
                            onChange={(e) => setToken(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-mini btn-green">
                        Enviar Código
                    </button>

                    <button
                        type="button"
                        className="btn-mini btn-red"
                        onClick={() => navigate("/")}
                    >
                        Cancelar
                    </button>
                </form>
            </div>
        </div>
    );
}
