import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [status, setStatus] = useState("laden");

    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";
    const apiUrl = `${apiBaseUrl}/api/projecten`;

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
                    setProject(data);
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
            <Link to="/projecten">← Terug naar projecten</Link>

            {status === "laden" && <p>Laden...</p>}
            {status === "niet-gevonden" && <p>Project {id} bestaat niet.</p>}
            {status === "fout" && <p>Fout bij ophalen.</p>}

            {status === "klaar" && project && (
                <article className="box">
                    <h2>{project.titel}</h2>
                    <p>{project.beschrijving}</p>
                    <p>Categorie: <strong>{project.categorie}</strong></p>
                    <a href={project.gitHubUrl} target="_blank" rel="noreferrer">GitHub Link</a>
                </article>
            )}
        </main>
    );
}

export default ProjectDetail;