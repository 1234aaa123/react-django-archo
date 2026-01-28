import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects({ projects }) {
  // Filter for both completed and upcoming, take top recent ones
  const list = Array.isArray(projects) ? projects : [];
  const featured = list.slice(0, 6);

  return (
    <section className="featured-projects section-padding">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>Featured Projects</h2>
            <p>A selection of our recent work and upcoming developments.</p>
          </div>

          <div className="projects-grid">
            {featured.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="section-footer">
            <Link to="/portfolio" className="btn btn-outline">View All Projects</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
