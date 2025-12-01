import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function ReceiveCode() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Solicitar código para:", email);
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-mini btn-green"
            onClick={() => navigate("/alter-password")}
          >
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
