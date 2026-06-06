function SearchBar({ search, setSearch }) {
  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Buscar candidato..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded w-full"
      />
    </div>
  );
}
