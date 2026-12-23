import { useEffect, useState } from "react";
import { checkBackend } from "../services/backend";

function BackendTest() {
    const [message, setMessage] = useState("Checking backend...");

    useEffect(() => {
        async function testConnection() {
            const result = await checkBackend();
            setMessage(result);
        }

        testConnection();
    }, []);

    return (
        <div>
            <h1>CampusHub Backend Test</h1>
            <p>{message}</p>
        </div>
    );
}

export default BackendTest;