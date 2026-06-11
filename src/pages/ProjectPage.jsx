import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ProjectCard from "../components/ProjectCard";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/${id}`)
      .then((res) => setProject(res.data.data))
      .catch(() => setError("Progetto non trovato."))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main className="container py-5">
      <Link to="/" className="btn btn-outline-secondary mb-4">
        &larr; Torna ai progetti
      </Link>

      {loading && (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Caricamento...</span>
          </div>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {project && <ProjectCard project={project} isDetail={true} />}
    </main>
  );
}
