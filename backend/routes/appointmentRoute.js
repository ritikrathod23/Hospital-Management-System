import express from "express";
const router = express.Router();

import {
  getAllAppointments,
  cancelAppointment,
  createAppointment,
} from "../controller/appointmentController.js";

import protectedRoute from "../middlewares/protectedRoute.js";

router.post("/add", protectedRoute, createAppointment);

router.put("/cancel/:id", protectedRoute, cancelAppointment);

router.get("/get", protectedRoute, getAllAppointments);

export default router;
