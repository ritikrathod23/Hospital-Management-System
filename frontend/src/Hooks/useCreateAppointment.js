import { useState } from "react";

const useCreateAppointment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createAppointment = async (appointmentData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:3000/appointment/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(appointmentData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create appointment");
      }

      return await response.json();
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createAppointment, loading, error };
};

export default useCreateAppointment;
