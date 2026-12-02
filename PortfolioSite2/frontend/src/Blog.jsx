import { useEffect, useState } from "react";
import "./App.css";
import {Link} from "react-router-dom";

function formatDatum(datum) {
    if (!datum) return "";
    const parsed = new Date(datum);
    if (Number.isNaN(parsed.getTime())) return datum;
    return parsed.toLocaleDateString("nl-NL", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function Blog() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function laadBlogs() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch("/api/blog", {
                    credentials: "include",
                });

                if (!response.ok) {
                    throw new Error("Kon de blogs niet ophalen.");
                }

                const data = await response.json();
                if (!cancelled) {
                    setBlogs(Array.isArray(data) ? data : []);
                }
            } catch (err) {
                if (!cancelled) {
                    setError("Er is een fout opgetreden bij het laden van de blogs.");
                    console.error("Fout:", err);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        laadBlogs();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <>
            <header>
                <h1>Blog overzicht</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling active">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling">contact</Link></li>
                        <li><Link to="/profiel" className="link_styling">profiel overzicht</Link></li>
                        <li><Link to="/" className="link_styling_home">home</Link></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section>
                    <h2>Mijn Posts</h2>
                    <div id="blogs-container">
                        {loading && <p>Blogs worden geladen...</p>}

                        {!loading && error && <p className="foutmelding">{error}</p>}

                        {!loading && !error && blogs.length === 0 && (
                            <p>Geen blog posts gevonden.</p>
                        )}

                        {!loading &&
                            !error &&
                            blogs.map((blog, index) => (
                                <article key={blog.id ?? index} className="box">
                                    <h3>{blog.titel}</h3>
                                    <p>
                                        <small>geplaatst op: {formatDatum(blog.datum)}</small>
                                    </p>
                                    <p>{blog.inhoud}</p>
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

export default Blog;