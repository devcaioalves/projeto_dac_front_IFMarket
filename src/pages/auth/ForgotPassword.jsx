import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/login.css";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Informe seu e-mail.");
            return;
        }

        try {
            const payload = { email };

            const response = await axios.post(
                "http://localhost:8080/br/com/ifmarket/recuperarsenha/v1/esqueci-senha",
                payload
            );

            if (response.data.includes("Usuário não encontrado")) {
                toast.error("Usuário não encontrado.");
                return; // não navega
            }

            toast.success(response.data);
            navigate("/receive-code");

        } catch (error) {
            if (error.response && error.response.status === 404) {
                toast.error("Usuário não encontrado.");
            } else {
                toast.error("Erro ao solicitar redefinição.");
            }
        }

    };

    return (
        <div className="login-container">
            <div className="login-card-white">
                <h2 className="login-title">Recuperar Senha</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>E-mail ou Matrícula</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="e-mail ou matrícula institucional"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-mini btn-green">
                        Solicitar Código
                    </button>

                    <button
                        type="button"
                        className="btn-mini btn-blue"
                        onClick={() => navigate("/")}
                    >
                        Voltar ao Login
                    </button>
                </form>
            </div>
        </div>
    );
}