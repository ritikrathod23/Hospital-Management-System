import React from "react";
import useCancelAppointment from "../Hooks/useCancelAppointment";
import useGetAllAppointmentsHook from "../Hooks/useGetAllAppointments";


function AppointmentCard({ appointment }) {
  const { cancelAppointment, loading } = useCancelAppointment();  
  const { fetchAppointments } = useGetAllAppointmentsHook();

  

  const handleCancel = () => {
    cancelAppointment(appointment._id);
    fetchAppointments();
  };

  return (
    <div className="w-[350px] p-5 shadow-md rounded-xl border border-zinc-200 flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-zinc-200">
        Appointment with Dr. {appointment?.doctor?.name}
      </h3>

      <p className="text-sm text-zinc-200">
        <span className="font-medium">Patient:</span> {appointment?.patient?.name}
      </p>

      <p className="text-sm text-zinc-200">
        <span className="font-medium">Date:</span> {appointment.date}
      </p>

      <p className="text-sm text-zinc-200">
        <span className="font-medium">Time:</span> {appointment.time}
      </p>

      <p className="text-sm">
        <span className="font-medium">Status:</span>{" "}
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            appointment.status === "Scheduled"
              ? "bg-green-100 text-green-700"
              : appointment.status === "Cancelled"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {appointment.status}
        </span>
      </p>

      {appointment.status === "Pending" && (
        <button
          onClick={handleCancel}
          disabled={loading || appointment.status === "Cancelled"}
          className="mt-3 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
           {loading ? "Cancelling..." : "Cancel"}
        </button>

        
      )}
    </div>
  );
}

export default AppointmentCard;
