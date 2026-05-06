import { useEffect, useState } from "react";
import api from "./api";

export default function Dashboard() {

    const [mensagem, setMensagem] =
        useState<string>("");

    async function buscarDados() {

        try {

            const response = await api.get(
                "/dashboard/"
            );

            console.log(response.data);

        } catch (error) {

            console.log(error);

        }
    }

    async function verificarApps() {

        try {

            const app2 = await api.get(
                "/dashboard/"
            );

            const token =
                localStorage.getItem("access");

            const app1 = await api.get(
                "http://localhost:8003/api/teste/",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setMensagem(
                "Logado no App1 e App2"
            );

            console.log(app1.data);
            console.log(app2.data);

        } catch (error) {

            setMensagem(
                "Não autenticado em algum app"
            );

            console.log(error);

        }
    }

    useEffect(() => {

        buscarDados();

    }, []);

    return (

        <div>

            <h1>Dashboard</h1>

            <button onClick={verificarApps}>
                Verificar Login nos Apps
            </button>

            <p>{mensagem}</p>

        </div>
    );
}