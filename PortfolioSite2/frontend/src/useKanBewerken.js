import { useEffect, useState } from "react";

export function useKanBewerken() {
    const [kanBewerken, setKanBewerken] = useState(false);
    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";
    const apiUrl = `${apiBaseUrl}/api/authenticatie/me`;

    useEffect(() => {
        async function checkRol() {
            try {
                const response = await fetch(apiUrl, {
                    credentials: "include",
                });

                if (!response.ok) {
                    setKanBewerken(false);
                    return;
                }

                const data = await response.json();
                const rollen = data.roles || [];
                setKanBewerken(rollen.includes("Admin") || rollen.includes("Editor"));
            } catch {
                setKanBewerken(false);
            }
        }

        checkRol();
    }, []);

    return kanBewerken;
}