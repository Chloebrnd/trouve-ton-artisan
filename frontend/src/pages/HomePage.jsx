import { useEffect, useState } from "react";
import axios from "axios";
import ArtisanCard from "../components/ArtisanCard.jsx";

const API_URL = "http://localhost:4000/api";

export default function HomePage() {
  const [topArtisans, setTopArtisans] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}/artisans`, {
        headers: { "x-api-key": "dev-api-key" }
      })
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => b.note - a.note);
        setTopArtisans(sorted.slice(0, 3));
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container py-4">
      <section className="mb-5">
        <h1 className="mb-3">Comment trouver mon artisan&nbsp;?</h1>
        <ol className="how-to-list list-unstyled">
          <li><strong>1.</strong> Choisissez une catégorie dans le menu.</li>
          <li><strong>2.</strong> Filtrez les artisans selon vos besoins.</li>
          <li><strong>3.</strong> Consultez la fiche détaillée.</li>
          <li><strong>4.</strong> Contactez l’artisan via le formulaire.</li>
        </ol>
      </section>

      <section>
        <h2 className="mb-3">Les artisans du mois</h2>
        <div className="row g-3">
          {topArtisans.map((artisan) => (
            <div className="col-12 col-md-4" key={artisan.id}>
              <ArtisanCard artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
