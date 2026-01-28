export default function TeamList({ team }) {
  return (
    <div className="grid team">
      {team.map(m => (
        <div key={m.id} className="team-card">
          <img src={m.photo} alt={m.name} loading="lazy" />
          <h4>{m.name}</h4>
          <p>{m.position}</p>
        </div>
      ))}
    </div>
  );
}

