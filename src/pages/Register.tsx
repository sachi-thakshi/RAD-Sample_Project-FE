import { register, getMyDetails } from "../services/auth";
import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom"
import Swal from "sweetalert2"

function Register() {
//   const [name, setName] = useState("")
  const [firstname, setFirstName] = useState("")
  const [lastname, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Registered:", { firstname, lastname, email, password })

    try {
      const data: any = await register(firstname, lastname, email, password)
      console.log("Register response:", data)

      const token = data?.data?.accessToken || data?.accessToken

      if (token) {
        await localStorage.setItem("accessToken", token)

        const resData = await getMyDetails()
        console.log(resData)
        console.log("User Registered successfully")

        await Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          text: "Your account has been created successfully.",
          confirmButtonColor: "#7c3aed",
        })

        setFirstName("")
        setLastName("")
        setEmail("")
        setPassword("")
      } else {
        Swal.fire({
          icon: "warning",
          title: "Something Went Wrong",
          text: "User registered but no access token was received.",
          confirmButtonColor: "#f87171",
        })
      }
    } catch (err: any) {
      console.error("Registration error:", err)
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          err?.response?.data?.message ||
          "An error occurred during registration. Please try again.",
        confirmButtonColor: "#ef4444",
      })
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-purple-300 via-white to-purple-500 relative overflow-hidden">
      {/* Floating gradient blobs */}
      <div className="absolute w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob top-0 -left-20"></div>
      <div className="absolute w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000 top-0 right-0"></div>
      <div className="absolute w-72 h-72 bg-violet-400 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000 bottom-0 left-1/2"></div>

      {/* Register card */}
      <div className="backdrop-blur-xl bg-white/70 p-8 rounded-2xl shadow-2xl w-[90%] max-w-sm transform transition duration-500 hover:scale-[1.02] hover:shadow-purple-300/50 border border-white/20">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-purple-700 tracking-wide">
          Create Account
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* First Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="name"
              value={firstname}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition"
              placeholder="Jhon"
              required
            />
          </div>

          {/* First Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              type="name"
              value={lastname}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition"
              placeholder="Doe"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition"
              placeholder="example@email.com"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none pr-10 transition"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-purple-600 transition"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 focus:ring-4 focus:ring-purple-300 transition transform hover:scale-[1.02] active:scale-95"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center text-gray-700 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-700 font-semibold hover:underline hover:text-purple-800 transition"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register;