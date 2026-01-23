import "../../styles/navbar.css";
import logo from "../../assets/logo02.png";
import {
    FaSearch,
    FaUserCircle,
    FaHandHoldingUsd,
    FaDoorOpen,
} from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../../services/api.js";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
    const [menuAberto, setMenuAberto] = useState(false);
    const [busca, setBusca] = useState("");
    const menuRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    useEffect(() => {
        function handleClickOutside(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuAberto(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    async function realizarBusca() {
        const termo = busca.trim().toLowerCase();

        if (!termo) {
            toast.warn("Digite algo para buscar");
            return;
        }

        try {
            const { data } = await api.get(
                `/br/com/ifmarket/itemmanagent/v1/buscar`,
                { params: { termo } }
            );

            if (!data || data.length === 0) {
                toast.info("Nenhum produto encontrado com esse nome.");
                return;
            }

            navigate("/search", {
                state: { resultados: data, busca: termo },
            });

            setBusca("");
        } catch (error) {
            console.error(error);
            toast.error("Erro ao realizar busca.");
        }
    }

    function handleLogout() {
        logout();
        toast.success("Logout realizado com sucesso!");
        navigate("/", { replace: true });
    }

    function handleLogoClick() {
        if (!user) {
            navigate("/");
            return;
        }

        navigate("/home", { replace: true });
    }

    return (
        <header className="navbar-container">
            <div className="logo-area">
                <img
                    src={logo}
                    className="logo-img"
                    alt="IF Market"
                    onClick={handleLogoClick}
                />
            </div>

            <div className="search-area">
                <input
                    type="text"
                    placeholder="Buscar Produtos"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && realizarBusca()}
                />
                <button onClick={realizarBusca}>
                    <FaSearch />
                </button>
            </div>

            <div className="actions-area">
                {user && user.role !== "ADMINISTRADOR" && (
                    <button
                        className="announce-btn"
                        onClick={() => navigate("/create-announce")}
                    >
                        Anunciar <FaHandHoldingUsd />
                    </button>
                )}

                <FaUserCircle
                    className="user-icon"
                    onClick={() => setMenuAberto(!menuAberto)}
                />

                {menuAberto && (
                    <div className="user-card" ref={menuRef}>
                        <button
                            className="info-btn"
                            onClick={() => navigate("/user-settings")}
                        >
                            Alterar informações
                        </button>

                        {user && user.role !== "ADMINISTRADOR" && (
                            <button
                                className="info-btn"
                                onClick={() => navigate("/proposals")}
                            >
                                Propostas de troca
                            </button>
                        )}

                        <button className="exit-btn" onClick={handleLogout}>
                            <FaDoorOpen /> Sair
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
}
