import { useEffect, useState } from "react";
import client from "../api/client.js";
import ProjectGrid from "../components/ProjectGrid.jsx";
import FilterBar from "../components/FilterBar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Seo from "../components/Seo.jsx";
import Reveal from "../components/Reveal.jsx";

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("");
  const [q, setQ] = useState("");

  const [status, setStatus] = useState("all");

  const load = () => {
    const params = {};
    if (q) params.q = q;
    if (active) params.category = active;
    if (status !== "all") params.status = status;
    client.get("/projects/search/", { params }).then(r => setProjects(r.data.results || r.data));
  };

  useEffect(() => {
    client.get("/categories/").then(r => setCategories(r.data.results || r.data));
  }, []);

  useEffect(() => {
    load();
  }, [q, active, status]);

  return (
    <>
      <Seo title="Portfolio — Architecture" description="Project portfolio with filters and search." />
      <Reveal>
        <div className="section-header">
          <h2>Projects</h2>
        </div>
      </Reveal>
      <Reveal>
        <div className="toolbar">
          <div className="status-filters">
            <button className={`btn-filter ${status === "all" ? "active" : ""}`} onClick={() => setStatus("all")}>All</button>
            <button className={`btn-filter ${status === "completed" ? "active" : ""}`} onClick={() => setStatus("completed")}>Completed</button>
            <button className={`btn-filter ${status === "upcoming" ? "active" : ""}`} onClick={() => setStatus("upcoming")}>Upcoming</button>
          </div>
          <FilterBar categories={categories} active={active} onChange={setActive} />
          <SearchBar value={q} onChange={setQ} />
        </div>
      </Reveal>
      <Reveal>
        <ProjectGrid projects={projects} />
      </Reveal>
    </>
  );
}
