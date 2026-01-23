import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import "../../styles/login.css";
import InputPassword from "../../components/common/InputPassword";
import logo from "../../assets/logo.png";
import arco from "../../assets/arco.png";

import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    async function handleSubmit(e) {
        e.preventDefault();

        if (!email || !senha) {
            toast.error("Preencha email e senha.");
            return;
        }

        try {
            setLoading(true);

            // 🔐 CHAMA O BACKEND
            const { data } = await api.post(
                "/br/com/ifmarket/usermanagent/v1/login",
                { identificador: email, senha }
            );

            // ✅ SALVA USUÁRIO REAL (SEM SENHA)
            login(data);

            toast.success("Login realizado com sucesso!");
            navigate("/home");

        } catch (err) {
            console.error(err);
            toast.error("Credenciais inválidas");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <div className="logo-container">
                    <img src={arco} alt="ARCO IF" className="login-arco" />
                    <img src={logo} alt="IF Market" className="login-logo" />
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>E-mail ou Matrícula</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e-mail ou matrícula institucional"
                        />
                    </div>

                    <div className="input-group">
                        <label>Senha</label>

                        <InputPassword
                            value={senha}
                            onChange={setSenha}
                        />

                        <a
                            type="button"
                            className="forgot-pass"
                            onClick={() => navigate("/forgot-password")}
                        >
                            Esqueceu sua senha?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-green"
                        disabled={loading}
                    >
                        {loading ? "Entrando..." : "Entrar"}
                    </button>

                    <button
                        type="button"
                        className="btn btn-blue"
                        onClick={() => navigate("/criar-conta")}
                    >
                        Criar Conta
                    </button>
                </form>
            </div>
        </div>
    );
}
