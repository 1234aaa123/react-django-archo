import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client.js";
import Gallery from "../components/Gallery.jsx";
import Seo from "../components/Seo.jsx";
import Reveal from "../components/Reveal.jsx";

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  useEffect(() => {
    client.get(`/projects/${id}/`).then(r => setProject(r.data));
  }, [id]);

  if (!project) return null;

  const isUpcoming = project.status === "upcoming";

  return (
    <>
      <Seo title={`${project.title} — Architecture`} description={project.description?.slice(0, 150)} />
      <section className="project-details">
        <Reveal>
          <h1>{project.title}</h1>
          <div className={`status-badge ${project.status}`}>{project.status === "upcoming" ? "Upcoming Project" : "Completed Project"}</div>
          <div className="meta">
            <span>{isUpcoming ? `Expected: ${project.expected_completion_year || "TBD"}` : project.year}</span>
            <span>{project.location}</span>
          </div>

          <img className="cover" src={project.cover_image} alt={project.title} />

          <div className="project-meta">
            <div className="project-card">
              <h4>Location</h4>
              <p>{project.location}</p>
            </div>
            <div className="project-card">
              <h4>Category</h4>
              <p>{project.category?.name || "—"}</p>
            </div>
            <div className="project-card">
              <h4>{isUpcoming ? "Stage" : "Year Completed"}</h4>
              <p>{isUpcoming ? (project.stage || "—") : (project.year_completed || project.year)}</p>
            </div>
            {isUpcoming ? (
              <div className="project-card">
                <h4>Expected Completion</h4>
                <p>{project.expected_completion_year || "—"}</p>
              </div>
            ) : (
              <div className="project-card">
                <h4>Area</h4>
                <p>{project.area || "—"}</p>
              </div>
            )}
            <div className="project-card">
              <h4>Status</h4>
              <p style={{ textTransform: "capitalize" }}>{project.status}</p>
            </div>
            <div className="project-card">
              <h4>Team</h4>
              <p>{project.project_team || "—"}</p>
            </div>
          </div>

          <div className="content-section">
            <h3>{isUpcoming ? "Project Vision / Concept" : "Overview / Description"}</h3>
            <p className="desc">{project.description}</p>
            {project.design_concept && (
              <>
                <h3>Design Concept</h3>
                <p className="desc">{project.design_concept}</p>
              </>
            )}
          </div>
        </Reveal>

        <Reveal>
          <h3>{isUpcoming ? "Concept Renders" : "Project Gallery"}</h3>
          <Gallery images={project.images || []} videos={project.videos || []} mode="slider" />
        </Reveal>

        <Reveal>
          <div className="details-grid">
            {isUpcoming ? (
              <>
                {project.features && (
                  <div className="detail-block">
                    <h3>Key Features</h3>
                    <p>{project.features}</p>
                  </div>
                )}
                {project.impact && (
                  <div className="detail-block">
                    <h3>Expected Impact</h3>
                    <p>{project.impact}</p>
                  </div>
                )}
              </>
            ) : (
              <>
                {project.materials && (
                  <div className="detail-block">
                    <h3>Materials Used</h3>
                    <p>{project.materials}</p>
                  </div>
                )}
                {project.challenges_solutions && (
                  <div className="detail-block">
                    <h3>Challenges & Solutions</h3>
                    <p>{project.challenges_solutions}</p>
                  </div>
                )}
              </>
            )}
          </div>
        </Reveal>

        <Reveal>
          <div className="cta-section">
            <h3>{isUpcoming ? "Interested in this future development?" : "Like what you see?"}</h3>
            <button className="btn">{isUpcoming ? "Inquire for Future" : "Start a Project"}</button>
          </div>
        </Reveal>

      </section>
    </>
  );
}
