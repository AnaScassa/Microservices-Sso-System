import { useState } from "react";

import Login from "./Login";
import Dashboard from "./Dashboard";

export default function App() {

    const [logado, setLogado] = useState<boolean>(false);

    return (
        <div>

            {
                logado
                ?
                <Dashboard />
                :
                <Login setLogado={setLogado} />
            }

        </div>
    );
}