import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/login.css";

export default function AlterPassword() {
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    // Captura o token da URL
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!senha || !confirmarSenha) {
            toast.error("Preencha os dois campos de senha.");
            return;
        }

        if (senha !== confirmarSenha) {
            toast.error("As senhas não coincidem.");
            return;
        }

        try {
            const payload = { token, novaSenha: senha };

            const response = await axios.post(
                "http://localhost:8080/br/com/ifmarket/recuperarsenha/v1/redefinir-senha",
                payload
            );

            toast.success(response.data); // "Senha redefinida com sucesso!"
            navigate("/"); // volta para login

        } catch (error) {
            if (error.response) {
                toast.error(error.response.data || "Erro ao redefinir senha.");
            } else {
                toast.error("Erro de conexão com o servidor.");
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-card-white">
                <h2 className="login-title">Redefinir Senha</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Nova senha</label>
                        <input
                            type="password"
                            className="input"
                            placeholder="informe nova senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />

                        <label>Confirma nova senha</label>
                        <input
                            type="password"
                            className="input"
                            placeholder="informe nova senha novamente"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-mini btn-green">
                        Alterar Senha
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
