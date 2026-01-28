import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const isUpcoming = project.status === "upcoming";
  
  return (
    <div className="project-card">
      <div className="thumbnail">
        <img src={project.cover_image} alt={project.title} loading="lazy" />
        <div className={`status-tag ${isUpcoming ? "upcoming" : "completed"}`}>
          {isUpcoming ? "Upcoming" : "Completed"}
        </div>
        <div className="thumb-overlay">
          <h3>{project.title}</h3>
          <p>{project.location}</p>
        </div>
      </div>
      <div className="project-card-body">
        <Link to={`/projects/${project.id}`} className="link">View Details</Link>
      </div>
    </div>
  );
}

