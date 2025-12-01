import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import InputPassword from "../components/InputPassword";
import logo from "../assets/logo.png";
import arco from "../assets/arco.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (!email || !senha) {
      alert("Preencha email e senha.");
      return;
    }

    navigate("/home");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div class="logo-container">
          <img src={arco} alt="ARCO IF" className="login-arco" />
          <img src={logo} alt="IF Market" className="login-logo" />
        </div>

        <form onSubmit={submit}>
          <div className="input-group">
            <label>E-Mail ou Matrícula:</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e-mail ou matrícula institucional"
            />
          </div>

          <div className="input-group">
            <label>Senha:</label>

            <InputPassword
              value={senha}
              onChange={(value) => setSenha(value)}
            />
            <a
              className="forgot-pass"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("/forgot-password");
              }}
            >
              Esqueceu sua senha?
            </a>
          </div>

          <button type="submit" className="btn btn-green">
            Entrar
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
