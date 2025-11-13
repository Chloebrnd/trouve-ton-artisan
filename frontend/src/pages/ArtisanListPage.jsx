import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";
import ArtisanCard from "../components/ArtisanCard.jsx";

const API_URL = "http://localhost:4000/api";

export default function ArtisanListPage() {
  const { id } = useParams();
  const location = useLocation();
  const [artisans, setArtisans] = useState([]);

  const searchParams = new URLSearchParams(location.search);
  const q = searchParams.get("q") || "";

  useEffect(() => {
    const params = {};
    if (id && id !== "all") params.categorieId = id;
    if (q) params.q = q;

    axios
      .get(`${API_URL}/artisans`, {
        params,
        headers: { "x-api-key": "dev-api-key" }
      })
      .then((res) => setArtisans(res.data))
      .catch((err) => console.error(err));
  }, [id, q]);

  return (
    <div className="container py-4">
      <h1 className="mb-3">Artisans</h1>
      {q && <p className="mb-3">Résultats pour : <strong>{q}</strong></p>}
      <div className="row g-3">
        {artisans.map((artisan) => (
          <div className="col-12 col-md-4" key={artisan.id}>
            <ArtisanCard artisan={artisan} />
          </div>
        ))}
        {artisans.length === 0 && (
          <p>Aucun artisan trouvé pour ces critères.</p>
        )}
      </div>
    </div>
  );
}
