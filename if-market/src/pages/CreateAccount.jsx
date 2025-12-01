import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import InputPassword from "../components/InputPassword";

export default function CreateAccount() {
  const [tipo, setTipo] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Conta criada (simulado). Redirecionando para login...");
    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-card-white">
        <h2 className="login-title">Criação de Conta</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="label">Nome completo</label>
            <input className="input" placeholder="informe seu nome completo" />
          </div>

          <div className="input-group">
            <label className="label">E-Mail</label>
            <input
              className="input"
              type="email"
              placeholder="@academico.ifpb.edu.br / @ifpb.edu.br"
            />
          </div>

          <div className="input-group">
            <label className="label">Telefone</label>
            <input className="input" placeholder="informe seu telefone" />
          </div>

          <div className="input-group">
            <label className="label">Tipo de usuário</label>
            <select
              className="form-select"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="">Selecione</option>
              <option value="aluno">Aluno(a)</option>
              <option value="professor">Professor(a)</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          {tipo === "aluno" && (
            <div className="input-group">
              <label className="form-label">Matrícula</label>
              <input
                className="form-input"
                placeholder="informe sua matricula"
              />
            </div>
          )}

          <div className="input-group">
            <label className="form-label">Senha</label>
            <InputPassword />
          </div>

          <div className="input-group">
            <label className="form-label">Confirmar senha</label>
            <InputPassword />
          </div>

          <button className="btn-mini btn-green" type="submit">
            Criar
          </button>

          <button className="btn-mini btn-blue" onClick={() => navigate("/")}>
            Voltar ao login
          </button>
        </form>
      </div>
    </div>
  );
}
