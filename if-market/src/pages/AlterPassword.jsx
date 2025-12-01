import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function AlterPassword() {
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Solicitar código para:", senha);
  };

  return (
    <div className="login-container">
      <div className="login-card-white">
        <h2 className="login-title">Redefinir Senha</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nova senha</label>
            <input
              type="text"
              className="input"
              placeholder="informe nova senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
            <label>Confirma nova senha</label>
            <input
              type="text"
              className="input"
              placeholder="informe nova senha novamente"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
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
