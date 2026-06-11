export default function ProjectCard({ project, isDetail = false }) {
  const { title, client, period, description, category, tags } = project;

  const formattedPeriod = period
    ? new Date(period).toLocaleDateString("it-IT", {
        year: "numeric",
        month: "long",
      })
    : "N/D";

  // se isDetail è falso, allora reinderizza per la index
  if (!isDetail) {
    return (
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text mb-1">
            <span className="fw-semibold">Cliente:</span> {client}
          </p>
          <p className="card-text mb-1">
            <span className="fw-semibold">Periodo:</span> {formattedPeriod}
          </p>
          {category && (
            <p className="card-text mb-0">
              <span className="badge bg-secondary">{category.name}</span>
            </p>
          )}
        </div>
      </div>
    );
  }

  // se isDetail è true, allora reinderizza per la show, con dettagli completi
  return (
    <div className="card shadow">
      <div className="card-body">
        <h2 className="card-title mb-3">{title}</h2>

        <dl className="row mb-3">
          <dt className="col-sm-3">Cliente</dt>
          <dd className="col-sm-9">{client}</dd>

          <dt className="col-sm-3">Periodo</dt>
          <dd className="col-sm-9">{formattedPeriod}</dd>

          {/* short circuit evaluation solo se c'è la categoria */}
          {category && (
            <>
              <dt className="col-sm-3">Categoria</dt>
              <dd className="col-sm-9">
                <span className="badge bg-secondary">{category.name}</span>
              </dd>
            </>
          )}
        </dl>
        
      {/* short circuit evaluation solo se c'è la descrizione */}
        {description && (
          <div className="mb-3">
            <h6 className="fw-semibold">Descrizione</h6>
            <p className="card-text">{description}</p>
          </div>
        )}

      {/* short circuit evaluation solo se c'è almeno un tag */}
        {tags && tags.length > 0 && (
          <div>
            <h6 className="fw-semibold">Tags</h6>
            <div className="d-flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="badge"
                  style={{ backgroundColor: tag.color }}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
