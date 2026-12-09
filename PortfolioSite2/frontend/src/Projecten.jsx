import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useKanBewerken } from "./useKanBewerken";
import "./App.css";

function Projecten() {
    const kanBewerken = useKanBewerken();
    const [projectenData, setProjectenData] = useState([]);
    const [gekozenTaal, setGekozenTaal] = useState("alle");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";
    const apiUrl = `${apiBaseUrl}/api/projecten`;

    async function laadProjectenVanApi() {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error("Kon geen verbinding maken met de API");
            }

            const data = await response.json();
            setProjectenData(data);
        } catch (err) {
            console.error("Fout bij ophalen:", err);
            setError(true);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        laadProjectenVanApi();
    }, []);

    const gefilterdeProjecten =
        gekozenTaal === "alle"
            ? projectenData
            : projectenData.filter(
                (p) =>
                    p.categorie &&
                    p.categorie.toLowerCase().includes(gekozenTaal.toLowerCase())
            );

    return (
        <>
            <header>
                <h1>Projecten overzicht</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling active">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling">contact</Link></li>
                        <li><Link to="/profiel" className="link_styling">profiel overzicht</Link></li>
                        {kanBewerken && (
                            <li><Link to="/edit" className="link_styling">edit</Link></li>
                        )}
                        <li><Link to="/login" className="link_styling_home">inloggen</Link></li>
                        <li><Link to="/" className="link_styling_home">home</Link></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section>
                    <h2>Mijn Projecten</h2>

                    <div className="filter-container">
                        <label htmlFor="taal-filter">Filter op programmeertaal:</label>
                        <select
                            id="taal-filter"
                            value={gekozenTaal}
                            onChange={(e) => setGekozenTaal(e.target.value)}
                        >
                            <option value="alle">Alle talen</option>
                            <option value="C#">C#</option>
                            <option value="Python">Python</option>
                            <option value="Java">Java</option>
                            <option value="SQL">SQL</option>
                        </select>
                    </div>

                    <div id="projecten-container">
                        {loading && <p>Projecten laden...</p>}

                        {!loading && error && (
                            <p>Kan geen projecten laden uit de database.</p>
                        )}

                        {!loading && !error && gefilterdeProjecten.length === 0 && (
                            <p>Geen projecten gevonden.</p>
                        )}

                        {!loading && !error && gefilterdeProjecten.map((project, index) => (
                            <article key={project.id ?? index} className="box">
                                <h3>{project.titel}</h3>
                                <p>{project.beschrijving}</p>
                                <ul>
                                    <li>Categorie: <strong>{project.categorie}</strong></li>
                                    <li>
                                        Repository:{" "}
                                        <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
                                            GitHub Link
                                        </a>
                                    </li>
                                </ul>
                            </article>
                        ))}
                    </div>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Tariq Toerab. Alle rechten voorbehouden.</p>
                <p>Contact: <a href="mailto:24074209@student.hhs.nl">24074209@student.hhs.nl</a></p>
            </footer>
        </>
    );
}

export default Projecten;