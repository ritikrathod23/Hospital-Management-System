import React from "react";
import AppointmentCard from "../components/AppointmentCard";
import useGetAllAppointmentsHook from "../Hooks/useGetAllAppointments";

function Dashboard() {
  
  const { appointments, loading, error } = useGetAllAppointmentsHook();
  console.log("appointments", appointments)

  if (loading) return <p className="text-zinc-200">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const handleCancel = () => {};

  return (
    <div className="w-screen h-screen">
      <div className="flex gap-5 p-5">
        {appointments?.data?.map((appt) => (
          <AppointmentCard
            key={appt._id}
            appointment={appt}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
