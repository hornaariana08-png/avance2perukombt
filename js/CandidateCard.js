function CandidateCard({ candidate, onSelect }) {
  return (
    <div
      className="border rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition"
      onClick={() => onSelect(candidate)}
    >
      <img
        src={candidate.imagen}
        alt={candidate.nombre}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{candidate.nombre}</h2>

        <p className="text-gray-600">{candidate.partido}</p>
      </div>
    </div>
  );
}
