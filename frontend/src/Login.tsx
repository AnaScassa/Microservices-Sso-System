import { useState } from "react";
import axios from "axios";

type Props = {
    setLogado: React.Dispatch<
        React.SetStateAction<boolean>
    >;
};

export default function Login({
    setLogado
}: Props) {

    const [username, setUsername] =
        useState<string>("");

    const [password, setPassword] =
        useState<string>("");

    const [loading, setLoading] =
        useState<boolean>(false);

    async function fazerLogin() {

        setLoading(true);

        try {

            const response = await axios.post(
                "http://localhost:8003/api/token/",
                {
                    username,
                    password
                }
            );

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            setLogado(true);

        } catch (error) {

            alert("Usuário ou senha inválidos");

        } finally {

            setLoading(false);

        }
    }

    return (
        <div>

            <h1>Login</h1>

            <input
                type="text"
                placeholder="Usuário"
                value={username}
                onChange={(e) =>
                    setUsername(e.target.value)
                }
            />

            <br />

            <input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <br />

            <button
                onClick={fazerLogin}
                disabled={loading}
            >
                {
                    loading
                    ? "Entrando..."
                    : "Entrar"
                }
            </button>

        </div>
    );
}