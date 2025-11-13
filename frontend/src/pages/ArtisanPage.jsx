import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import StarRating from "../components/StarRating.jsx";

const API_URL = "http://localhost:4000/api";

export default function ArtisanPage() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/artisans/${id}`, {
        headers: { "x-api-key": "dev-api-key" }
      })
      .then((res) => setArtisan(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!artisan) {
    return (
      <div className="container py-4">
        <p>Chargement...</p>
      </div>
    );
  }

  const specialite = artisan.Specialite?.nom || "";
  const categorie = artisan.Specialite?.Categorie?.nom || "";

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-12 col-md-6">
          <h1 className="mb-2">{artisan.nom}</h1>
          <StarRating value={Number(artisan.note)} />
          <p className="mb-1">
            {specialite} – {categorie}
          </p>
          <p className="mb-1">{artisan.ville}</p>
          {artisan.site_web && (
            <p>
              Site web :{" "}
              <a href={artisan.site_web} target="_blank" rel="noreferrer">
                {artisan.site_web}
              </a>
            </p>
          )}
          <section className="mt-3">
            <h2 className="h5">À propos</h2>
            <p>{artisan.description}</p>
          </section>
        </div>
        <div className="col-12 col-md-6">
          <section>
            <h2 className="h5 mb-3">Contacter cet artisan</h2>
            <p>
              Ce formulaire est à titre d'exemple pour le projet. Vous pouvez
              adapter l'envoi réel plus tard.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Formulaire soumis (à implémenter côté backend).");
              }}
            >
              <div className="mb-3">
                <label className="form-label">Nom</label>
                <input className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Objet</label>
                <input className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4" required />
              </div>
              <button className="btn btn-primary" type="submit">
                Envoyer
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
