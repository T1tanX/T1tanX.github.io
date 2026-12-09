import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function BlogDetail() {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [status, setStatus] = useState("laden");

    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";
    const apiUrl = `${apiBaseUrl}/api/blog`;

    useEffect(() => {
        let actief = true;
        setStatus("laden");

        fetch(`${apiUrl}/${id}`)
            .then((res) => {
                if (res.status === 404) {
                    if (actief) setStatus("niet-gevonden");
                    return null;
                }
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((data) => {
                if (actief && data) {
                    setBlog(data);
                    setStatus("klaar");
                }
            })
            .catch(() => {
                if (actief) setStatus("fout");
            });

        return () => { actief = false; };
    }, [id]);

    return (
        <main>
            <Link to="/blogs">← Terug naar blogs</Link>

            {status === "laden" && <p>Laden...</p>}
            {status === "niet-gevonden" && <p>Blog {id} bestaat niet.</p>}
            {status === "fout" && <p>Fout bij ophalen.</p>}

            {status === "klaar" && blog && (
                <article className="box">
                    <h2>{blog.titel}</h2>
                    <p>{new Date(blog.datum).toLocaleDateString("nl-NL")}</p>
                    <p>{blog.inhoud}</p>
                </article>
            )}
        </main>
    );
}

export default BlogDetail;