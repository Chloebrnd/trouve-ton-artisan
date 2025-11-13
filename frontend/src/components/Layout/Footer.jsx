import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="main-footer mt-4 py-4 bg-light border-top">
      <div className="container d-flex flex-column flex-md-row justify-content-between gap-3">
        <div>
          <strong>Plateforme "Trouve ton artisan"</strong>
          <p className="mb-0">
            Antenne Auvergne-Rhône-Alpes<br />
            10 rue Exemple, 69000 Lyon<br />
            Tél. 04 00 00 00 00
          </p>
        </div>
        <div>
          <ul className="list-unstyled mb-0">
            <li><Link to="/legal/mentions-legales">Mentions légales</Link></li>
            <li><Link to="/legal/donnees-personnelles">Données personnelles</Link></li>
            <li><Link to="/legal/accessibilite">Accessibilité</Link></li>
            <li><Link to="/legal/cookies">Cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
