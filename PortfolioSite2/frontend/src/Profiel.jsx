import { Link } from "react-router-dom";
import { useKanBewerken } from "./useKanBewerken";
import "./App.css";

function Profiel() {
    const kanBewerken = useKanBewerken();
    
    return (
        <>
            <header>
                <h1>Wie ben ik?</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling">contact</Link></li>
                        <li><Link to="/profiel" className="link_styling active">profiel overzicht</Link></li>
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
                    <h2>Over Mij</h2>
                    <h3>Introductie</h3>
                    <p>
                        Mijn naam is Tariq Toerab, ik ben 19 jaar oud en ik woon in Den Haag.
                        Ik heb 3 jaartjes havo gedaan op Hofstad Mavo Havo en daarna 2 jaartjes havo op
                        Hofstad Lyceum voordat ik begon aan de opleiding Software Engineering aan De Haagse Hogeschool.
                        Ik had gekozen voor deze opleiding omdat het mij leuk en interessant leek.
                    </p>

                    <h3>Een paar feitjes over mij:</h3>
                    <ul>
                        <li>Ik hou van film/series kijken in mijn vrije tijd</li>
                        <li>Gamen doe ik ook graag in mijn vrije tijd</li>
                        <li>Mijn lievelingseten is pizza</li>
                        <li>Mijn lievelingskleur is groen</li>
                    </ul>

                    <h3>Mijn Vaardigheden</h3>
                    <ul>
                        <li>Programmeertalen: Java (gevorderd), Python (gemiddeld), C# (gemiddeld), JavaScript (basis)</li>
                        <li>Databases &amp; SQL: gemiddeld</li>
                        <li>HTML/CSS: basis</li>
                        <li>JavaFX: basis</li>
                        <li>Git &amp; GitHub: gemiddeld</li>
                        <li>Agile/Scrum: basis</li>
                        <li>AI &amp; Machine Learning: basis tot gemiddeld</li>
                        <li>Talen: Nederlands (moedertaal), Engels (vloeiend – B2/C1)</li>
                    </ul>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Tariq Toerab. Alle rechten voorbehouden.</p>
                <p>Contact: <a href="mailto:24074209@student.hhs.nl">24074209@student.hhs.nl</a></p>
            </footer>
        </>
    );
}

export default Profiel;