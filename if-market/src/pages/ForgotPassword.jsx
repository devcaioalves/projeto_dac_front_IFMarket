import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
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

          <button
            type="submit"
            className="btn-mini btn-green"
            onClick={() => navigate("/receive-code")}
          >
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
