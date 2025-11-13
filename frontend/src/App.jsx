import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import ArtisanListPage from "./pages/ArtisanListPage.jsx";
import ArtisanPage from "./pages/ArtisanPage.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import Header from "./components/Layout/Header.jsx";
import Footer from "./components/Layout/Footer.jsx";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100 app">
      <Header />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categorie/:id" element={<ArtisanListPage />} />
          <Route path="/artisan/:id" element={<ArtisanPage />} />
          <Route path="/legal/:slug" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
