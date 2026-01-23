import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const usuarioSalvo = localStorage.getItem("usuario");
        console.log("🔍 AuthContext - localStorage:", usuarioSalvo);

        if (usuarioSalvo) {
            const parsed = JSON.parse(usuarioSalvo);
            console.log("✅ AuthContext - usuário carregado:", parsed);
            setUser(parsed);
        } else {
            console.log("❌ AuthContext - nenhum usuário logado");
        }
    }, []);

    function login(userData) {
        console.log("🔐 AuthContext - login:", userData);
        setUser(userData);
        localStorage.setItem("usuario", JSON.stringify(userData));
    }

    function logout() {
        console.log("🚪 AuthContext - logout");
        setUser(null);
        localStorage.removeItem("usuario");
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth deve ser usado dentro de AuthProvider");
    }

    return context;
}
