import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useKanBewerken } from "./useKanBewerken";
import "./App.css";

const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";
const authBaseUrl = `${apiBaseUrl}/api/authenticatie`;

function Auth() {
    const kanBewerken = useKanBewerken();
    const [gebruiker, setGebruiker] = useState(null); 
    const [checkBezig, setCheckBezig] = useState(true);

    // Login state
    const [loginUsername, setLoginUsername] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    // Register state
    const [regUsername, setRegUsername] = useState("");
    const [regEmail, setRegEmail] = useState("");
    const [regPassword, setRegPassword] = useState("");

    const [melding, setMelding] = useState("");

    async function checkIngelogdeGebruiker() {
        try {
            const response = await fetch(`${authBaseUrl}/me`, {
                credentials: "include",
            });

            if (!response.ok) {
                setGebruiker(null);
                return;
            }

            const data = await response.json();
            setGebruiker(data);
        } catch (error) {
            console.error("Fout bij checken login-status:", error);
            setGebruiker(null);
        } finally {
            setCheckBezig(false);
        }
    }

    useEffect(() => {
        checkIngelogdeGebruiker();
    }, []);

    async function handleLogin(e) {
        e.preventDefault();
        setMelding("");

        try {
            const response = await fetch(`${authBaseUrl}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    username: loginUsername,
                    password: loginPassword,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                setMelding(data.message || "Inloggen mislukt.");
                return;
            }

            setLoginPassword("");
            setMelding(data.message || "Succesvol ingelogd!");
            await checkIngelogdeGebruiker();
        } catch (error) {
            console.error("Fout bij inloggen:", error);
            setMelding("Kon geen verbinding maken bij het inloggen.");
        }
    }

    async function handleRegister(e) {
        e.preventDefault();
        setMelding("");

        try {
            const response = await fetch(`${authBaseUrl}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    username: regUsername,
                    email: regEmail,
                    password: regPassword,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                setMelding("Registreren mislukt. Controleer je invoer (min. 6 tekens en 1 hoofdletter).");
                return;
            }

            setRegPassword("");
            setMelding(data.message || "Account aangemaakt!");
        } catch (error) {
            console.error("Fout bij registreren:", error);
            setMelding("Kon geen verbinding maken bij het registreren.");
        }
    }

    async function handleLogout() {
        setMelding("");
        try {
            await fetch(`${authBaseUrl}/logout`, {
                method: "POST",
                credentials: "include",
            });
        } catch (error) {
            console.error("Fout bij uitloggen:", error);
        } finally {
            setGebruiker(null);
            setMelding("Je bent uitgelogd.");
        }
    }

    return (
        <>
            <header>
                <h1>Account</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling">contact</Link></li>
                        <li><Link to="/profiel" className="link_styling">profiel overzicht</Link></li>
                        {kanBewerken && (
                            <li><Link to="/edit" className="link_styling">edit</Link></li>
                        )}
                        <li><Link to="/login" className="link_styling_home active">inloggen</Link></li>
                        <li><Link to="/" className="link_styling_home">home</Link></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section>
                    {checkBezig && <p>Login-status controleren...</p>}

                    {!checkBezig && gebruiker && (
                        <div className="box">
                            <h2>Ingelogd</h2>
                            <p>Gebruiker: <strong>{gebruiker.username}</strong></p>
                            <p>Rol: <strong>{gebruiker.roles?.join(", ") || "Geen rol"}</strong></p>
                            <button type="button" onClick={handleLogout}>Uitloggen</button>
                        </div>
                    )}

                    {!checkBezig && !gebruiker && (
                        <>
                            <h2>Inloggen</h2>
                            <form onSubmit={handleLogin}>
                                <div>
                                    <label htmlFor="login-username">Gebruikersnaam</label><br />
                                    <input
                                        id="login-username"
                                        type="text"
                                        value={loginUsername}
                                        onChange={(e) => setLoginUsername(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="login-password">Wachtwoord</label><br />
                                    <input
                                        id="login-password"
                                        type="password"
                                        value={loginPassword}
                                        onChange={(e) => setLoginPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <br />
                                <button type="submit">Inloggen</button>
                            </form>

                            <hr />

                            <h2>Registreren</h2>
                            <form onSubmit={handleRegister}>
                                <div>
                                    <label htmlFor="reg-username">Gebruikersnaam</label><br />
                                    <input
                                        id="reg-username"
                                        type="text"
                                        value={regUsername}
                                        onChange={(e) => setRegUsername(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="reg-email">E-mail</label><br />
                                    <input
                                        id="reg-email"
                                        type="email"
                                        value={regEmail}
                                        onChange={(e) => setRegEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="reg-password">Wachtwoord (min. 6 tekens, 1 hoofdletter)</label><br />
                                    <input
                                        id="reg-password"
                                        type="password"
                                        value={regPassword}
                                        onChange={(e) => setRegPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <br />
                                <button type="submit">Registreren</button>
                            </form>
                        </>
                    )}

                    {melding && <p>{melding}</p>}
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Tariq Toerab. Alle rechten voorbehouden.</p>
                <p>Contact: <a href="mailto:24074209@student.hhs.nl">24074209@student.hhs.nl</a></p>
            </footer>
        </>
    );
}

export default Auth;