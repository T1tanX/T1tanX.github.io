import { useState } from "react";
import "./App.css";
import {Link} from "react-router-dom";
import { useKanBewerken } from "./useKanBewerken";

function valideerVelden(naamText, emailText, berichtText) {
    const fouten = {
        naam: "",
        email: "",
        bericht: "",
    };

    if (naamText === "") {
        fouten.naam = "Vul je naam in.";
    }

    if (
        emailText === "" ||
        !(
            emailText.includes("@") &&
            emailText.endsWith(".com") &&
            emailText === emailText.toLowerCase()
        )
    ) {
        fouten.email =
            "Vul een geldig e-mailadres in (@, .com, geen hoofdletters).";
    }

    if (berichtText.length < 10) {
        fouten.bericht = "Het bericht moet minimaal 10 tekens lang zijn.";
    }

    return fouten;
}

function Contact() {
    const kanBewerken = useKanBewerken();
    const [naam, setNaam] = useState("");
    const [email, setEmail] = useState("");
    const [bericht, setBericht] = useState("");
    const [fouten, setFouten] = useState({ naam: "", email: "", bericht: "" });
    const [verzonden, setVerzonden] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();

        const naamText = naam.trim();
        const emailText = email.trim();
        const berichtText = bericht.trim();

        const nieuweFouten = valideerVelden(naamText, emailText, berichtText);
        setFouten(nieuweFouten);

        const isGeldig =
            !nieuweFouten.naam && !nieuweFouten.email && !nieuweFouten.bericht;

        if (isGeldig) {
            setVerzonden(true);
            setNaam("");
            setEmail("");
            setBericht("");
        } else {
            setVerzonden(false);
        }
    }

    return (
        <>
            <header>
                <h1>Contact</h1>
                <nav>
                    <ul className="menu">
                        <li><Link to="/projecten" className="link_styling">projecten overzicht</Link></li>
                        <li><Link to="/blogs" className="link_styling">blog overzicht</Link></li>
                        <li><Link to="/contact" className="link_styling active">contact</Link></li>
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
                    <h2>Neem contact op</h2>

                    {verzonden && (
                        <p
                            id="succes-melding"
                            style={{ color: "green", fontWeight: "bold" }}
                        >
                            Bedankt! Je bericht is verzonden.
                        </p>
                    )}

                    <form id="contact-form" noValidate onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="naam">Naam *</label>
                            <br />
                            <input
                                type="text"
                                id="naam"
                                value={naam}
                                onChange={(e) => setNaam(e.target.value)}
                                aria-describedby="naam-fout"
                            />
                            <br />
                            <span id="naam-fout" className="foutmelding" aria-live="polite">
                {fouten.naam}
              </span>
                        </div>

                        <div>
                            <label htmlFor="email">E-mail *</label>
                            <br />
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                aria-describedby="email-fout"
                            />
                            <br />
                            <span id="email-fout" className="foutmelding" aria-live="polite">
                {fouten.email}
              </span>
                        </div>

                        <div>
                            <label htmlFor="bericht">Bericht *</label>
                            <br />
                            <textarea
                                id="bericht"
                                rows="4"
                                value={bericht}
                                onChange={(e) => setBericht(e.target.value)}
                                aria-describedby="bericht-fout"
                            />
                            <br />
                            <span
                                id="bericht-fout"
                                className="foutmelding"
                                aria-live="polite"
                            >
                {fouten.bericht}
              </span>
                        </div>
                        <br />

                        <button type="submit" className="link_styling_home">
                            Versturen
                        </button>
                    </form>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Tariq Toerab. Alle rechten voorbehouden.</p>
                <p>Contact: <a href="mailto:24074209@student.hhs.nl">24074209@student.hhs.nl</a></p>
            </footer>
        </>
    );
}

export default Contact;