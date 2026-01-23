import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/login.css";
import InputPassword from "../../components/common/InputPassword.jsx";

export default function CreateAccount() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone] = useState("");
    const [role, setRole] = useState(""); // backend espera ALUNO, PROFESSOR, OUTRO
    const [matricula, setMatricula] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // validações básicas
        if (!nome || !email || !telefone || !role || !senha || !confirmarSenha) {
            toast.error("Preencha todos os campos obrigatórios.");
            return;
        }

        if (senha !== confirmarSenha) {
            toast.error("As senhas não coincidem.");
            return;
        }

        if (role === "ALUNO" && !matricula.trim()) {
            toast.error("A matrícula é obrigatória para alunos.");
            return;
        }

        try {
            const payload = {
                nome,
                email,
                telefone,
                role, // já no formato esperado pelo enum
                matricula: role === "ALUNO" ? matricula : null,
                senha,
                confirmarSenha,
            };

            const { data } = await axios.post(
                "http://localhost:8080/br/com/ifmarket/usermanagent/v1/criar-usuario",
                payload
            );

            // se backend retornar mensagem de erro padronizada
            if (data.mensagemErro) {
                toast.error(data.mensagemErro);
            } else {
                toast.success("Conta criada com sucesso!");
                navigate("/");
            }
        } catch (error) {
            if (error.response?.data) {
                const err = error.response.data;
                toast.error(
                    typeof err === "string"
                        ? err
                        : err.mensagem || err.mensagemErro || "Erro ao criar conta."
                );
            } else {
                toast.error("Erro de conexão com o servidor.");
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-card-white">
                <h2 className="login-title">Criação de Conta</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="label">Nome completo</label>
                        <input
                            className="input"
                            placeholder="Informe seu nome completo"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="label">E-Mail</label>
                        <input
                            className="input"
                            type="email"
                            placeholder="@academico.ifpb.edu.br / @ifpb.edu.br"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="label">Telefone</label>
                        <input
                            className="input"
                            placeholder="Informe seu telefone"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="label">Tipo de usuário</label>
                        <select
                            className="form-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="">Selecione</option>
                            <option value="ALUNO">Aluno(a)</option>
                            <option value="PROFESSOR">Professor(a)</option>
                        </select>
                    </div>

                    {role === "ALUNO" && (
                        <div className="input-group">
                            <label className="form-label">Matrícula</label>
                            <input
                                className="form-input"
                                placeholder="Informe sua matrícula"
                                value={matricula}
                                onChange={(e) => setMatricula(e.target.value)}
                            />
                        </div>
                    )}

                    <div className="input-group">
                        <label className="form-label">Senha</label>
                        <InputPassword value={senha} onChange={setSenha} />
                    </div>

                    <div className="input-group">
                        <label className="form-label">Confirmar senha</label>
                        <InputPassword value={confirmarSenha} onChange={setConfirmarSenha} />
                    </div>

                    <button className="btn-mini btn-green" type="submit">
                        Criar
                    </button>

                    <button
                        type="button"
                        className="btn-mini btn-blue"
                        onClick={() => navigate("/")}
                    >
                        Voltar ao login
                    </button>
                </form>
            </div>
        </div>
    );
}