function PostOpportunity() {
  return (
    <div className="container">

      <h1 className="page-title">
        Post Opportunity
      </h1>

      <div className="card">

        <input
          placeholder="Job Title"
        />

        <input
          placeholder="Location"
        />

        <textarea
          placeholder="Required Skills"
        />

        <button className="btn">
          Publish Opportunity
        </button>

      </div>

    </div>
  );
}

export default PostOpportunity;