import React, { useState } from "react";
import { doctors } from "../components/data/doctors"; // ✅ Corrected path
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Find a Doctor</h1>
      <input
        type="text"
        placeholder="Search by name or specialization"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full mb-4"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="p-4 border rounded cursor-pointer hover:shadow"
            onClick={() => navigate(`/doctor/${doc.id}`)}
          >
            <img src={doc.image} alt={doc.name} className="w-24 h-24 rounded-full" />
            <h2 className="text-lg font-semibold mt-2">{doc.name}</h2>
            <p>{doc.specialization}</p>
            <p className={doc.available ? "text-green-600" : "text-red-600"}>
              {doc.available ? "Available" : "Not Available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LandingPage;
