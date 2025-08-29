import Appointment from "../modules/appointmentModel.js";
import User from "../modules/UserModel.js";

//create ticket
export const createAppointment = async (req, res) => {
  try {
    const { patient, doctor, date, time, status, remarks } = req.body;

    // 1. Check required fields
    if (!patient || !doctor || !date || !time) {
      return res.status(400).json({ message: "Patient, doctor, date and time are required" });
    }

    // 2. Validate users
    const patientUser = await User.findById(patient);
    const doctorUser = await User.findById(doctor);

    if (!patientUser || patientUser.role !== "user") {
      return res.status(400).json({ message: "Invalid patient ID or role" });
    }
    if (!doctorUser || doctorUser.role !== "doctor") {
      return res.status(400).json({ message: "Invalid doctor ID or role" });
    }

    // 3. Prevent double booking (same doctor, same date & time)
    const existingAppointment = await Appointment.findOne({ doctor, date, time });
    if (existingAppointment) {
      return res.status(400).json({ message: "This time slot is already booked for the doctor" });
    }

    // 4. Validate status or set default
    const validStatuses = ["Pending", "Confirmed", "Completed", "Cancelled"];
    const appointmentStatus = status && validStatuses.includes(status) ? status : "Pending";

    // 5. Create appointment
    const appointment = new Appointment({
      patient,
      doctor,
      date,
      time,
      status: appointmentStatus,
      remarks: remarks || "",
    });

    const newAppointment = await appointment.save();

    res.status(201).json({
      message: "New appointment created successfully",
      appointment: newAppointment,
    });

  } catch (error) {
    console.error("❌ Error in creating appointment:", error.message);
    res.status(500).json({ message: "Server error. Could not create appointment" });
  }
};

//get all tickets
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({})
      .populate("patient", "name age gender") 
      .populate("doctor", "name specialization department")
      .sort({ date: 1, time: 1 });

    res.status(200).json({
      success: true,
      message: "Appointments fetched successfully",
      count: appointments.length,
      data: appointments,
    });

  } catch (error) {
    console.error("❌ Error in getting appointments:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

//cancel Appointment
export const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    // Update status instead of deleting
    appointment.status = "Cancelled";
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment canceled successfully",
      data: appointment,
    });

  } catch (error) {
    console.error("❌ Error canceling appointment:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};



const appointments = {
    createAppointment,
    getAllAppointments,
} 

export default appointments;