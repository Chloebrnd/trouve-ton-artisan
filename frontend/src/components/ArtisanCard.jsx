import { Link } from "react-router-dom";
import StarRating from "./StarRating.jsx";

export default function ArtisanCard({ artisan }) {
  const specialite = artisan.Specialite?.nom || "";
  const ville = artisan.ville || "";

  return (
    <div className="card h-100 artisan-card">
      <div className="card-body">
        <h3 className="h5 card-title">{artisan.nom}</h3>
        <StarRating value={Number(artisan.note)} />
        <p className="mb-1 text-muted">{specialite}</p>
        <p className="mb-2">{ville}</p>
        <Link to={`/artisan/${artisan.id}`} className="btn btn-primary">
          Voir la fiche
        </Link>
      </div>
    </div>
  );
}
