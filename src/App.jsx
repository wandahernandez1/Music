import Header from "./components/Header";
import ThemeProvider from "./components/ThemeProvider";
import { useTheme } from "./components/useTheme";
import "./App.css";

function AppContent() {
  const { theme } = useTheme();

  return (
    <div className={`app-container ${theme}`}>
      <Header />
      <main className="main-content">
        <section className="hero-section">
          <h1>Bienvenido a Music App</h1>
          <p className="subtitle">Experimenta el cambio de tema</p>
        </section>

        <section className="content-section">
          <div className="card">
            <h3> Música</h3>
            <p>Descubre tu música favorita en cualquier momento</p>
          </div>

          <div className="card">
            <h3> Playlists</h3>
            <p>Crea y comparte tus listas de reproducción</p>
          </div>

          <div className="card">
            <h3> Favoritos</h3>
            <p>Guarda tus canciones preferidas</p>
          </div>
        </section>

        <footer className="footer">
          <p>
            © 2025 Music App - Tema actual:{" "}
            <strong>{theme === "light" ? "Claro " : "Oscuro "}</strong>
          </p>
        </footer>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
