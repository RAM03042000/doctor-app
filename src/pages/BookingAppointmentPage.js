import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { doctors } from "../components/data/doctors"; // ✅ Corrected relative path

function BookAppointmentPage() {
  const { id } = useParams();
  const selectedDoctor = doctors.find((d) => d.id === parseInt(id)); // ✅ Changed variable name

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: ""
  });

  const [confirmed, setConfirmed] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  if (!selectedDoctor) return <p>Doctor not found.</p>;
  if (confirmed) return <p className="text-green-600 text-center mt-10">Appointment confirmed!</p>;

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Book with Dr. {selectedDoctor.name}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="name"
          type="text"
          placeholder="Your Name"
          required
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="date"
          type="date"
          required
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="time"
          type="time"
          required
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          Confirm
        </button>
      </form>
    </div>
  );
}

export default BookAppointmentPage;
