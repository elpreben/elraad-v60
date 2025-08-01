import { useEffect, useState } from "react";
import { saveAs } from "file-saver";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cases, setCases] = useState([]);
  const [search, setSearch] = useState("");

  const handleLogin = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASS) {
      setIsLoggedIn(true);
    } else {
      alert("Feil passord");
    }
  };

  const fetchCases = async () => {
    const res = await fetch("/api/admin/get-all");
    const data = await res.json();
    setCases(data);
  };

  const updateStatus = async (id, status) => {
    await fetch("/api/admin/update-status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchCases();
  };

  const exportCSV = () => {
    const header = "Saksnummer,Epost,Beskrivelse,Status\n";
    const rows = cases
      .map(c => `${c.id},${c.email},${c.description},${c.status}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "saker.csv");
  };

  useEffect(() => {
    if (isLoggedIn) fetchCases();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="p-10">
        <h1 className="text-2xl mb-4">Admin Login</h1>
        <input
          type="password"
          className="border p-2 mr-2"
          placeholder="Passord"
          onChange={e => setPassword(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2"
          onClick={handleLogin}
        >
          Logg inn
        </button>
      </div>
    );
  }

  const filteredCases = cases.filter(c =>
    c.email.includes(search) || c.id.includes(search)
  );

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Admin Panel</h1>
      <div className="flex mb-4">
        <input
          className="border p-2 mr-2"
          placeholder="Søk epost/saksnummer"
          onChange={e => setSearch(e.target.value)}
        />
        <button
          className="bg-green-500 text-white px-4 py-2"
          onClick={exportCSV}
        >
          Eksporter CSV
        </button>
      </div>
      <table className="table-auto border w-full">
        <thead>
          <tr>
            <th className="border px-2">Saksnr</th>
            <th className="border px-2">E-post</th>
            <th className="border px-2">Beskrivelse</th>
            <th className="border px-2">Status</th>
            <th className="border px-2">Endre</th>
          </tr>
        </thead>
        <tbody>
          {filteredCases.map(c => (
            <tr key={c.id}>
              <td className="border px-2">{c.id}</td>
              <td className="border px-2">{c.email}</td>
              <td className="border px-2">{c.description}</td>
              <td
                className={\`border px-2 $\{
                  c.status === "Ny"
                    ? "bg-red-200"
                    : c.status === "Under behandling"
                    ? "bg-yellow-200"
                    : "bg-green-200"
                }\`}
              >
                {c.status}
              </td>
              <td className="border px-2">
                <select
                  value={c.status}
                  onChange={e => updateStatus(c.id, e.target.value)}
                >
                  <option>Ny</option>
                  <option>Under behandling</option>
                  <option>Ferdig</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}