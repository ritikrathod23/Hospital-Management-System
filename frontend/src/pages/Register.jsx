import React, { useState } from "react";
import useRegister from "../Hooks/useRegister";

function Register() {
  const { register, loading, error, success } = useRegister();
  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    role: "user", // default role
    age: "",
    gender: "",
    speciality: "",
    department: "",
    slots: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(form);
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-zinc-800">
      <div className="w-[400px] p-8 rounded-2xl flex flex-col gap-5 border border-zinc-300 bg-zinc-800 shadow-md">
        <h2 className="text-2xl font-semibold text-center">Sign Up</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Name */}
          <label htmlFor="name" className="text-sm font-medium">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />

          {/* Username */}
          <label htmlFor="username" className="text-sm font-medium">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />

          {/* Password */}
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />

          {/* Role */}
          <label htmlFor="role" className="text-sm font-medium">Role</label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            className="p-2 border bg-zinc-800 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          >
            <option value="">--- choose ----</option>
            <option value="user">User</option>
            <option value="doctor">Doctor</option>
          </select>

          {/* Conditional fields */}
          {form.role === "user" && (
            <>
              <label htmlFor="age" className="text-sm font-medium">Age</label>
              <input
                id="age"
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
                className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />

              <label htmlFor="gender" className="text-sm font-medium">Gender</label>
              <select
                id="gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="p-2 border bg-zinc-800 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              >
                <option value="">--- choose ---</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </>
          )}

          {form.role === "doctor" && (
            <>
              <label htmlFor="speciality" className="text-sm font-medium">Speciality</label>
              <input
                id="speciality"
                name="speciality"
                type="text"
                value={form.speciality}
                onChange={handleChange}
                className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />

              <label htmlFor="department" className="text-sm font-medium">Department</label>
              <input
                id="department"
                name="department"
                type="text"
                value={form.department}
                onChange={handleChange}
                className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />

              <label htmlFor="slots" className="text-sm font-medium">Available Slots</label>
              <input
                id="slots"
                name="slots"
                type="text"
                placeholder="e.g. Mon-Fri 10AM-2PM"
                value={form.slots}
                onChange={handleChange}
                className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              />
            </>
          )}

          {/* Feedback messages */}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-500 text-sm">{success}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-500"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
