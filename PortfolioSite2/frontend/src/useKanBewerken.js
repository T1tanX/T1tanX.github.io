import { useEffect, useState } from "react";

export function useKanBewerken() {
    const [kanBewerken, setKanBewerken] = useState(false);

    useEffect(() => {
        async function checkRol() {
            try {
                const response = await fetch("http://localhost:5050/api/authenticatie/me", {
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