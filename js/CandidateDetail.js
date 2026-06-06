function CandidateDetail({ candidate }) {
  if (!candidate) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
      <h2 className="text-3xl font-bold">{candidate.nombre}</h2>

      <h3 className="text-xl text-gray-600">{candidate.partido}</h3>

      <img
        src={candidate.imagen}
        alt={candidate.nombre}
        className="w-64 my-4 rounded"
      />

      <p>{candidate.info}</p>

      <h3 className="mt-4 font-bold">Fortalezas</h3>

      <ul className="list-disc ml-6">
        {candidate.fortalezas.map((f, index) => (
          <li key={index}>{f}</li>
        ))}
      </ul>

      <h3 className="mt-4 font-bold">Debilidades</h3>

      <ul className="list-disc ml-6">
        {candidate.debilidades.map((d, index) => (
          <li key={index}>{d}</li>
        ))}
      </ul>
    </div>
  );
}
