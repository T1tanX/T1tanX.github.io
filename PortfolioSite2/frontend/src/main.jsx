import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

const originalFetch = window.fetch.bind(window);

window.fetch = (input, init = {}) => {
    const method = (init.method || "GET").toUpperCase();
    if (["POST", "PUT", "DELETE"].includes(method)) {
        const headers = new Headers(init.headers || {});
        headers.set("X-CSRF-PROTECTION", "1");
        init = { ...init, credentials: "include", headers };
    }
    return originalFetch(input, init);
};

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);