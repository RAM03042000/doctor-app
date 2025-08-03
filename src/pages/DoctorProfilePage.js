import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doctors } from "../components/data/doctors"; // ✅ Correct path

function DoctorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const selectedDoctor = doctors.find((d) => d.id === parseInt(id)); // ✅ Renamed variable

  if (!selectedDoctor) return <p>Doctor not found.</p>;

  return (
    <div className="p-4 max-w-xl mx-auto">
      <img
        src={selectedDoctor.image}
        alt={selectedDoctor.name}
        className="w-32 h-32 rounded-full mx-auto"
      />
      <h1 className="text-2xl font-bold text-center mt-2">{selectedDoctor.name}</h1>
      <p className="text-center">{selectedDoctor.specialization}</p>
      <p className="text-center">Experience: {selectedDoctor.experience} years</p>
      <button
        onClick={() => navigate(`/book/${selectedDoctor.id}`)}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Book Appointment
      </button>
    </div>
  );
}

export default DoctorProfilePage;
