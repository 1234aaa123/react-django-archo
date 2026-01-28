export default function FilterBar({ categories, active, onChange }) {
  return (
    <div className="filter-bar">
      <button className={active === "" ? "active" : ""} onClick={() => onChange("")}>All</button>
      {categories.map(c => (
        <button key={c.slug} className={active === c.slug ? "active" : ""} onClick={() => onChange(c.slug)}>
          {c.name}
        </button>
      ))}
    </div>
  );
}

