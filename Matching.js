function Matching() {

  const workers = [
    {
      name: "Worker A",
      score: 95
    },
    {
      name: "Worker B",
      score: 91
    },
    {
      name: "Worker C",
      score: 88
    }
  ];

  return (
    <div className="container">

      <h1 className="page-title">
        AI Matching Results
      </h1>

      {workers.map((worker, index) => (

        <div
          className="card"
          key={index}
        >

          <h2>{worker.name}</h2>

          <p>
            Match Score:
            {worker.score}%
          </p>

        </div>

      ))}

    </div>
  );
}

export default Matching;