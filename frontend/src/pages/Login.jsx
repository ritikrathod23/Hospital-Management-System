import React, { useState } from "react";
import useLogin from "../Hooks/useLogin";
import {useNavigate}  from 'react-router'

function Login() {
  const navigate = useNavigate ()
  const { login, loading, error } = useLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await login(username, password);
    if (data) {
      // console.log("Login successful:", data);
      navigate("/dashboard");
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-zinc-800 text-zinc-200">
      <div className="w-[400px] p-8 rounded-2xl flex flex-col gap-5 border border-zinc-300 bg-zinc-800 shadow-md">
        <h2 className="text-2xl font-semibold text-center">Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Username */}
          <label htmlFor="username" className="text-sm font-medium">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 text-white"
          />

          {/* Password */}
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 text-white"
          />

          {/* Error */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
