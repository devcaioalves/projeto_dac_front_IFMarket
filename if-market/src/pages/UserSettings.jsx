import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/user-settings.css";

export default function UserSettings() {
  const [selected, setSelected] = useState("info");

  return (
    <>
      <Navbar />

      <div className="settings-container">
        <aside className="settings-sidebar">
          <button
            className={selected === "info" ? "side-btn active" : "side-btn"}
            onClick={() => setSelected("info")}
          >
            Minhas Informações
          </button>

          <button
            className={selected === "ads" ? "side-btn active" : "side-btn"}
            onClick={() => setSelected("ads")}
          >
            Meus Anúncios
          </button>
        </aside>
        <main className="settings-content">
          {selected === "info" && <UserInfoForm />}
          {selected === "ads" && <UserAds />}
        </main>
      </div>
    </>
  );
}

function UserInfoForm() {
  return (
    <div className="content-box">
      <h2>Alterar Informações</h2>

      <label>Nome</label>
      <input type="text" placeholder="Seu nome" />

      <label>E-mail</label>
      <input type="email" placeholder="email@if.com" />

      <label>Telefone</label>
      <input type="text" placeholder="(00) 00000-0000" />

      <button className="save-btn">Salvar Alterações</button>
    </div>
  );
}

function UserAds() {
  return (
    <div className="content-box">
      <h2>Meus Anúncios</h2>

      <div className="ad-item">
        <div className="ad-info">
          <p className="ad-title">Notebook Dell</p>
          <p className="ad-price">R$ 2.000</p>
        </div>
        <button className="edit-ad-btn">Editar</button>
      </div>

      <div className="ad-item">
        <div className="ad-info">
          <p className="ad-title">Calculadora Científica</p>
          <p className="ad-price">R$ 80</p>
        </div>
        <button className="edit-ad-btn">Editar</button>
      </div>
    </div>
  );
}
