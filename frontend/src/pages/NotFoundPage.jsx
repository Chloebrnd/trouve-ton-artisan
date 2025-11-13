import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 mb-3">Oups !</h1>
      <p className="mb-4">
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn btn-primary">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
