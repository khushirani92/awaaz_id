import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <>
      <section className="hero">

        <h1>
          Awaaz <span>ID</span>
        </h1>

        <p>
          Trust-Based Identity & AI Matching Platform
          helping workers, freelancers and labourers
          build verified digital identities.
        </p>

        {/* ✅ FIXED ROUTE MATCH */}
        <button
          className="btn"
          onClick={() => navigate("/identity")}
        >
          🚀 Create Identity
        </button>

      </section>

      <div className="container">

        <section className="stats">

          <div className="card">
            <h2>10K+</h2>
            <p>Workers Registered</p>
          </div>

          <div className="card">
            <h2>5K+</h2>
            <p>Verified Profiles</p>
          </div>

          <div className="card">
            <h2>2K+</h2>
            <p>Opportunities Posted</p>
          </div>

          <div className="card">
            <h2>95%</h2>
            <p>Matching Accuracy</p>
          </div>

        </section>

      </div>
    </>
  );
}

export default Home;