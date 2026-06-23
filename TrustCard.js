function TrustCard({ score }) {
  return (
    <div
      style={{
        width: "250px",
        padding: "20px",
        borderRadius: "12px",
        background: "#f8fafc",
        boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Trust Score</h3>

      <h1>{score}/100</h1>

      <p>
        Based on skills, experience, reviews and
        profile completion.
      </p>
    </div>
  );
}

export default TrustCard;