import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";
import { useKanBewerken } from "./useKanBewerken";

function Blog() {
    const kanBewerken = useKanBewerken();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";
    const apiUrl = `${apiBaseUrl}/api/blog`;

    async function laadBlogs() {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error("Kon de blogs niet ophalen.");
            }

            const blogsLijst = await response.json();
            setBlogs(blogsLijst);
        } catch (err) {
            console.error("Fout:", err);
            setError(true);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        laadBlogs();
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
                    <h2>Mijn Posts</h2>
                    <div id="blogs-container">
                        {loading && <p>Blogs worden geladen...</p>}

                        {!loading && error && (
                            <p>Er is een fout opgetreden bij het laden van de blogs.</p>
                        )}

                        {!loading && !error && blogs.length === 0 && (
                            <p>Geen blog posts gevonden.</p>
                        )}

                        {!loading && !error && blogs.map((blog, index) => {
                            const Datum = new Date(blog.datum).toLocaleDateString("nl-NL", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            });

                            return (
                                <article key={blog.id ?? index} className="box">
                                    <h3>{blog.titel}</h3>
                                    <p><small>geplaatst op: {Datum}</small></p>
                                    <p>{blog.inhoud}</p>
                                </article>
                            );
                        })}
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