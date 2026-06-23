function OpportunityCard({
  title,
  location,
  skills,
}) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "15px",
        borderRadius: "10px",
      }}
    >
      <h3>{title}</h3>

      <p>
        <strong>Location:</strong> {location}
      </p>

      <p>
        <strong>Skills:</strong> {skills}
      </p>

      <button>Apply</button>
    </div>
  );
}

export default OpportunityCard;
