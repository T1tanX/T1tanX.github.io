import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

const apiOrigin = import.meta.env.VITE_API_URL || "http://localhost:5050";
const baseUrl = `${apiOrigin}/api`;
const vandaag = new Date().toISOString().split("T")[0];

function Edit() {
    const [gebruiker, setGebruiker] = useState(null);
    const [checkBezig, setCheckBezig] = useState(true);
    const [melding, setMelding] = useState("");

    const [blogs, setBlogs] = useState([]);
    const [projecten, setProjecten] = useState([]);

    const [blogTitel, setBlogTitel] = useState("");
    const [blogDatum, setBlogDatum] = useState(vandaag);
    const [blogInhoud, setBlogInhoud] = useState("");
    const [blogId, setBlogId] = useState("");

    const [projectTitel, setProjectTitel] = useState("");
    const [projectBeschrijving, setProjectBeschrijving] = useState("");
    const [projectCategorie, setProjectCategorie] = useState("");
    const [projectGitHubUrl, setProjectGitHubUrl] = useState("");
    const [projectDatum, setProjectDatum] = useState(vandaag);
    const [projectId, setProjectId] = useState("");

    const rollen = gebruiker?.roles || [];
    const heeftToegang = rollen.includes("Admin") || rollen.includes("Editor");

    async function laadGegevens() {
        try {
            const [blogRes, projectRes] = await Promise.all([
                fetch(`${baseUrl}/blog`),
                fetch(`${baseUrl}/projecten`),
            ]);

            if (blogRes.ok) {
                setBlogs(await blogRes.json());
            }
            if (projectRes.ok) {
                setProjecten(await projectRes.json());
            }
        } catch (err) {
            console.error("Fout bij laden van blogs/projecten:", err);
        }
    }

    async function checkRechten() {
        try {
            const response = await fetch(`${baseUrl}/authenticatie/me`, {
                credentials: "include",
            });

            if (!response.ok) {
                setGebruiker(null);
                return;
            }

            const data = await response.json();
            setGebruiker(data);
        } catch (err) {
            console.error("Fout bij ophalen gebruiker:", err);
            setGebruiker(null);
        } finally {
            setCheckBezig(false);
        }
    }

    useEffect(() => {
        checkRechten();
        laadGegevens();
    }, []);

    // --- BLOG ACTIES ---
    async function handleBlogToevoegen(e) {
        e.preventDefault();
        setMelding("");

        try {
            const response = await fetch(`${baseUrl}/blog`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    titel: blogTitel,
                    datum: blogDatum,
                    inhoud: blogInhoud,
                }),
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                setMelding(data.message || "Blog toevoegen mislukt.");
                return;
            }

            setBlogTitel("");
            setBlogInhoud("");
            setMelding(data.message || "Blog toegevoegd.");
            await laadGegevens();
        } catch (err) {
            console.error("Fout:", err);
            setMelding("Verbindingsfout bij toevoegen van blog.");
        }
    }

    async function handleBlogBijwerken(e) {
        e.preventDefault();
        setMelding("");

        if (!blogId) {
            setMelding("Vul eerst een Blog ID in om bij te werken.");
            return;
        }

        try {
            const response = await fetch(`${baseUrl}/blog/${blogId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    titel: blogTitel,
                    datum: blogDatum,
                    inhoud: blogInhoud,
                }),
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                setMelding(data.message || "Blog bijwerken mislukt (controleer ID en rol).");
                return;
            }

            setMelding(data.message || "Blog bijgewerkt.");
            await laadGegevens();
        } catch (err) {
            console.error("Fout:", err);
            setMelding("Verbindingsfout bij bijwerken van blog.");
        }
    }

    async function handleBlogVerwijderen() {
        setMelding("");

        if (!blogId) {
            setMelding("Vul eerst een Blog ID in om te verwijderen.");
            return;
        }

        if (!window.confirm(`Weet je zeker dat je blog ${blogId} wilt verwijderen?`)) {
            return;
        }

        try {
            const response = await fetch(`${baseUrl}/blog/${blogId}`, {
                method: "DELETE",
                credentials: "include",
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                setMelding(data.message || "Blog verwijderen mislukt (alleen Admin mag verwijderen).");
                return;
            }

            setBlogId("");
            setMelding(data.message || "Blog verwijderd.");
            await laadGegevens();
        } catch (err) {
            console.error("Fout:", err);
            setMelding("Verbindingsfout bij verwijderen van blog.");
        }
    }

    // --- PROJECT ACTIES ---
    async function handleProjectToevoegen(e) {
        e.preventDefault();
        setMelding("");

        try {
            const response = await fetch(`${baseUrl}/projecten`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    titel: projectTitel,
                    beschrijving: projectBeschrijving,
                    categorie: projectCategorie,
                    gitHubUrl: projectGitHubUrl,
                    datum: projectDatum,
                }),
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                setMelding(data.message || "Project toevoegen mislukt.");
                return;
            }

            setProjectTitel("");
            setProjectBeschrijving("");
            setProjectCategorie("");
            setProjectGitHubUrl("");
            setMelding(data.message || "Project toegevoegd.");
            await laadGegevens();
        } catch (err) {
            console.error("Fout:", err);
            setMelding("Verbindingsfout bij toevoegen van project.");
        }
    }

    async function handleProjectBijwerken(e) {
        e.preventDefault();
        setMelding("");

        if (!projectId) {
            setMelding("Vul eerst een Project ID in om bij te werken.");
            return;
        }

        try {
            const response = await fetch(`${baseUrl}/projecten/${projectId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    titel: projectTitel,
                    beschrijving: projectBeschrijving,
                    categorie: projectCategorie,
                    gitHubUrl: projectGitHubUrl,
                    datum: projectDatum,
                }),
            });

            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                setMelding(data.message || "Project bijwerken mislukt (controleer ID en rol).");
                return;
            }

            setMelding("Project bijgewerkt.");
            await laadGegevens();
        } catch (err) {
            console.error("Fout:", err);
            setMelding("Verbindingsfout bij bijwerken van project.");
        }
    }

    async function handleProjectVerwijderen() {
        setMelding("");

        if (!projectId) {
            setMelding("Vul eerst een Project ID in om te verwijderen.");
            return;
        }

        if (!window.confirm(`Weet je zeker dat je project ${projectId} wilt verwijderen?`)) {
            return;
        }

        try {
            const response = await fetch(`${baseUrl}/projecten/${projectId}`, {
                method: "DELETE",
                credentials: "include",
            });

            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                setMelding(data.message || "Project verwijderen mislukt.");
                return;
            }

            setProjectId("");
            setMelding("Project verwijderd.");
            await laadGegevens();
        } catch (err) {
            console.error("Fout:", err);
            setMelding("Verbindingsfout bij verwijderen van project.");
        }
    }

    return (
        <>
            <header>
                <h1>Edit</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling">contact</Link></li>
                        <li><Link to="/profiel" className="link_styling">profiel overzicht</Link></li>
                        {heeftToegang && (
                            <li><Link to="/edit" className="link_styling active">edit</Link></li>
                        )}
                        <li><Link to="/login" className="link_styling">inloggen</Link></li>
                        <li><Link to="/" className="link_styling_home">home</Link></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section>
                    {checkBezig && <p>Rechten controleren...</p>}

                    {!checkBezig && !heeftToegang && (
                        <p>Je hebt geen toegang tot deze pagina. Log in als Admin of Editor.</p>
                    )}

                    {!checkBezig && heeftToegang && (
                        <>
                            <p>
                                Ingelogd als <strong>{gebruiker.username}</strong> ({rollen.join(", ")})
                            </p>
                            {melding && <p><strong>{melding}</strong></p>}

                            <hr />

                            <h2>Blogs beheren</h2>
                            <p>Beschikbare Blog IDs:</p>
                            <ul>
                                {blogs.map((b) => (
                                    <li key={b.id}>
                                        <strong>ID: {b.id}</strong> – {b.titel}{" "}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setBlogId(String(b.id));
                                                setBlogTitel(b.titel || "");
                                                setBlogInhoud(b.inhoud || "");
                                                if (b.datum) {
                                                    setBlogDatum(String(b.datum).split("T")[0]);
                                                }
                                            }}
                                        >
                                            Gebruik ID
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            <form onSubmit={handleBlogToevoegen}>
                                <div>
                                    <label htmlFor="blog-titel">Titel</label><br />
                                    <input
                                        id="blog-titel"
                                        type="text"
                                        value={blogTitel}
                                        onChange={(e) => setBlogTitel(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="blog-datum">Datum</label><br />
                                    <input
                                        id="blog-datum"
                                        type="date"
                                        value={blogDatum}
                                        onChange={(e) => setBlogDatum(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="blog-inhoud">Inhoud</label><br />
                                    <textarea
                                        id="blog-inhoud"
                                        value={blogInhoud}
                                        onChange={(e) => setBlogInhoud(e.target.value)}
                                        required
                                    />
                                </div>
                                <br />
                                <button type="submit">Blog aanmaken (POST)</button>
                            </form>

                            <br />
                            <div>
                                <label htmlFor="blog-id">Blog ID (voor wijzigen of verwijderen)</label><br />
                                <input
                                    id="blog-id"
                                    type="number"
                                    value={blogId}
                                    onChange={(e) => setBlogId(e.target.value)}
                                />
                                <br /><br />
                                <button type="button" onClick={handleBlogBijwerken}>
                                    Blog wijzigen op ID (PUT)
                                </button>{" "}
                                <button type="button" onClick={handleBlogVerwijderen}>
                                    Blog verwijderen op ID (DELETE)
                                </button>
                            </div>

                            <hr />

                            <h2>Projecten beheren</h2>
                            <p>Beschikbare Project IDs:</p>
                            <ul>
                                {projecten.map((p) => (
                                    <li key={p.id}>
                                        <strong>ID: {p.id}</strong> – {p.titel} ({p.categorie}){" "}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setProjectId(String(p.id));
                                                setProjectTitel(p.titel || "");
                                                setProjectBeschrijving(p.beschrijving || "");
                                                setProjectCategorie(p.categorie || "");
                                                setProjectGitHubUrl(p.gitHubUrl || "");
                                                if (p.datum) {
                                                    setProjectDatum(String(p.datum).split("T")[0]);
                                                }
                                            }}
                                        >
                                            Gebruik ID
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            <form onSubmit={handleProjectToevoegen}>
                                <div>
                                    <label htmlFor="project-titel">Titel</label><br />
                                    <input
                                        id="project-titel"
                                        type="text"
                                        value={projectTitel}
                                        onChange={(e) => setProjectTitel(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project-beschrijving">Beschrijving</label><br />
                                    <textarea
                                        id="project-beschrijving"
                                        value={projectBeschrijving}
                                        onChange={(e) => setProjectBeschrijving(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project-categorie">Categorie</label><br />
                                    <input
                                        id="project-categorie"
                                        type="text"
                                        value={projectCategorie}
                                        onChange={(e) => setProjectCategorie(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project-github">GitHub URL</label><br />
                                    <input
                                        id="project-github"
                                        type="text"
                                        value={projectGitHubUrl}
                                        onChange={(e) => setProjectGitHubUrl(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project-datum">Datum</label><br />
                                    <input
                                        id="project-datum"
                                        type="date"
                                        value={projectDatum}
                                        onChange={(e) => setProjectDatum(e.target.value)}
                                        required
                                    />
                                </div>
                                <br />
                                <button type="submit">Project aanmaken (POST)</button>
                            </form>

                            <br />
                            <div>
                                <label htmlFor="project-id">Project ID (voor wijzigen of verwijderen)</label><br />
                                <input
                                    id="project-id"
                                    type="number"
                                    value={projectId}
                                    onChange={(e) => setProjectId(e.target.value)}
                                />
                                <br /><br />
                                <button type="button" onClick={handleProjectBijwerken}>
                                    Project wijzigen op ID (PUT)
                                </button>{" "}
                                <button type="button" onClick={handleProjectVerwijderen}>
                                    Project verwijderen op ID (DELETE)
                                </button>
                            </div>
                        </>
                    )}
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Tariq Toerab. Alle rechten voorbehouden.</p>
                <p>Contact: <a href="mailto:24074209@student.hhs.nl">24074209@student.hhs.nl</a></p>
            </footer>
        </>
    );
}

export default Edit;