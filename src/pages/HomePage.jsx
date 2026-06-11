import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ProjectCard from "../components/ProjectCard";

const API_URL = import.meta.env.VITE_API_URL;

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => setProjects(res.data.data))
      .catch(() => setError("Impossibile caricare i progetti."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="container py-5">
      <h1 className="mb-4 text-uppercase text-success">I miei progetti</h1>

      {loading && (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Caricamento...</span>
          </div>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && projects.length === 0 && (
        <p className="text-muted">Nessun progetto trovato.</p>
      )}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {projects.map((project) => (
          <div className="col" key={project.id}>
            <Link to={`/projects/${project.id}`}
              className="text-decoration-none text-dark "
>
              <ProjectCard project={project} isDetail={false} />
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
