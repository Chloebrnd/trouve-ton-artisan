import { useParams } from "react-router-dom";

export default function LegalPage() {
  const { slug } = useParams();

  const titles = {
    "mentions-legales": "Mentions légales",
    "donnees-personnelles": "Données personnelles",
    accessibilite: "Accessibilité",
    cookies: "Cookies"
  };

  const title = titles[slug] || "Informations légales";

  return (
    <div className="container py-4">
      <h1 className="mb-3">{title}</h1>
      <p>Contenu en cours de rédaction dans le cadre du projet.</p>
    </div>
  );
}
