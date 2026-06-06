const { useState, useEffect } = React;

function App() {
  const [candidates, setCandidates] = useState([]);
  const [selected, setSelected] = useState(null);

  const [search, setSearch] = useState("");

  const [registered, setRegistered] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetch("data/candidatos.json")
      .then((response) => response.json())
      .then((data) => {
        setCandidates(data);

        if (data.length > 0) {
          setSelected(data[0]);
        }
      });
  }, []);

  const filteredCandidates = candidates.filter((candidate) =>
    candidate.nombre.toLowerCase().includes(search.toLowerCase()),
  );

  if (!registered) {
    return (
      <div className="login">
        <h2>Registro</h2>

        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={() => {
            if (name && email) {
              setRegistered(true);
            }
          }}
        >
          Registrarse
        </button>
      </div>
    );
  }

  return (
    <div>
      <Header />

      <h2
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        Bienvenido, {name}
      </h2>

      <SearchBar search={search} setSearch={setSearch} />

      {selected && (
        <div className="p-6">
          <CandidateDetail candidate={selected} />
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6 p-6">
        {filteredCandidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onSelect={setSelected}
          />
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
