import React, { useState, useEffect } from "react";
import useCreateAppointment from "../Hooks/useCreateAppointment";

const CreateAppointment = () => {
  const { createAppointment, loading, error, appointment } = useCreateAppointment();

  const [patientLocal, setPatientLocal] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );

  const [form, setForm] = useState({
    doctorId: "",
    date: "",
    time: "",
    remark: "",
    status: "Pending",
    patient: patientLocal?._id || "",
  });

  // Update patient id if localStorage changes
  useEffect(() => {
    const handleStorage = () => {
      const user = JSON.parse(localStorage.getItem("user"));
      setPatientLocal(user);
      setForm((prev) => ({ ...prev, patient: user?._id || "" }));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Clear form on successful appointment
  useEffect(() => {
    if (appointment) {
      setForm({
        doctorId: "",
        date: "",
        time: "",
        remark: "",
        status: "Pending",
        patient: patientLocal?._id || "",
      });
    }
  }, [appointment, patientLocal]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!form.doctorId || !form.date || !form.time || !form.remark) {
      alert("Please fill all fields.");
      return;
    }
    await createAppointment(form);
  };

  return (
    <div className="bg-zinc-800 min-h-screen flex items-center justify-center text-zinc-200">
      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-2xl shadow-md bg-zinc-700 w-96"
      >
        <h2 className="text-xl font-bold mb-4">Book Appointment</h2>

        <input
          type="text"
          name="doctorId"
          placeholder="Doctor ID"
          value={form.doctorId}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-zinc-600 text-zinc-200"
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-zinc-600 text-zinc-200"
          required
        />

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-zinc-600 text-zinc-200"
          required
        />

        <textarea
          name="remark"
          placeholder="Reason for appointment"
          value={form.remark}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-zinc-600 text-zinc-200"
          required
        />

        {/* Hidden input for patient id */}
        <input type="hidden" name="patient" value={form.patient} />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded"
        >
          {loading ? "Booking..." : "Book Appointment"}
        </button>

        {error && <p className="text-red-400 mt-2">{error}</p>}
        {appointment && (
          <p className="text-green-400 mt-2">Appointment booked!</p>
        )}
      </form>
    </div>
  );
};

export default CreateAppointment;