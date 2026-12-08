import { useEffect, useState, useCallback } from "react";
import "./App.css";
import {Link} from "react-router-dom";
import { useKanBewerken } from "./useKanBewerken";

function Index() {
    const kanBewerken = useKanBewerken();
    const [fact, setFact] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [refreshTick, setRefreshTick] = useState(0);

    useEffect(() => {
        let cancelled = false;

        async function haalFeitjeOp() {
            setLoading(true);
            setError(false);

            try {
                const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
                if (!response.ok) {
                    throw new Error("Netwerkfout");
                }
                const data = await response.json();

                if (!cancelled) {
                    setFact(data.text);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(true);
                    console.error("Fout bij ophalen feitje:", err);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        haalFeitjeOp();

        return () => {
            cancelled = true;
        };
    }, [refreshTick]);

    const handleNieuwFeitje = useCallback(() => {
        setRefreshTick((prev) => prev + 1);
    }, []);

    return (
        <>
            <header>
                <h1>Portfolio Site</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling">contact</Link></li>
                        <li><Link to="/profiel" className="link_styling">profiel overzicht</Link></li>
                        {kanBewerken && (
                            <li><Link to="/edit" className="link_styling">edit</Link></li>
                        )}
                        <li><Link to="/login" className="link_styling_home">inloggen</Link></li>
                        <li><Link to="/" className="link_styling_home active">home</Link></li>
                    </ul>
                </nav>
            </header>

            <main>
                <div className="profiel_page_box_container">
                    <article className="profiel_page_box">
                        <h2 className="h2_styling">Homepage</h2>
                        <p>
                            Je bent nu in de Homepage. Hier kun je in de andere blokken lezen wat elke pagina op mijn site
                            ongeveer inhoud.
                        </p>
                    </article>

                    <article className="profiel_page_box">
                        <h2 className="h2_styling">Profiel</h2>
                        <p>
                            Bij profiel overzicht kun je meer te weten komen over wie ik ben en wat voor Software Engineering-gerelateerde
                            vaardigheden ik bezit.
                        </p>
                    </article>

                    <article className="profiel_page_box">
                        <h2 className="h2_styling">Projecten</h2>
                        <p>
                            Bij projecten overzicht kun je een paar projecten zien waar ik aan heb gewerkt. Er staat ook
                            bij elk project een link naar de repository.
                        </p>
                    </article>

                    <article className="profiel_page_box">
                        <h2 className="h2_styling">Blog</h2>
                        <p>
                            Hier verzamel ik een aantal updates, gebeurtenissen, inzichten en handige lessen die ik tijdens mijn studie
                            meeneem.
                        </p>
                    </article>

                    <article className="profiel_page_box">
                        <h2 className="h2_styling">💡 Feitje van de dag</h2>

                        {loading && <p id="fact-tekst">Aan het laden...</p>}

                        {!loading && error && (
                            <p id="fact-fout" className="foutmelding">
                                Er is iets misgegaan bij het ophalen van het feitje.
                            </p>
                        )}

                        {!loading && !error && <p id="fact-tekst">{fact}</p>}

                        <button id="refresh-fact-btn" type="button" onClick={handleNieuwFeitje} disabled={loading}>
                            Nieuw feitje
                        </button>
                    </article>
                </div>
            </main>

            <footer>
                <p>&copy; 2026 Tariq Toerab. Alle rechten voorbehouden.</p>
                <p>Contact: <a href="mailto:24074209@student.hhs.nl">24074209@student.hhs.nl</a></p>
            </footer>
        </>
    );
}

export default Index;