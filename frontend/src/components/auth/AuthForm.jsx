import api from "../../api/axios.js"
import { useState } from "react";
import {
  ArrowRight,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserRound,
  UserPlus,
} from "lucide-react";

export default function AuthForm({user, setUser}) {
  const [activeTab, setActiveTab] = useState("signin");
  const [showPassword, setShowPassword] = useState(false);

  const isSignIn = activeTab === "signin";

  //form login

  //form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })


  const handleChange= (e)=>{
    const {name, value}= e.target

    setFormData((prev)=>({
      ...prev, 
      [name] : value,
    }))
  }


  //api regsiter and login
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if(isSignIn){
      let response = await api.post("/auth/login", formData)

      console.log("Server Response:", response.data)

      //get me api call immediately
      

    } else {
      let response = await api.post("/auth/register", formData)

    console.log("Server Response:", response.data)
    }
  } catch (error){
    console.log("Error :", error.response?.data || error.message)
  }
};




  return (
    <div className="flex min-h-[650px] flex-col justify-center bg-white px-6 py-10 md:px-10 lg:px-16">

      {/* Logo */}
      <div className="mb-8 flex items-center justify-center gap-3 lg:mb-10">
        <div className="flex h-12 w-12 -skew-x-12 items-center justify-center rounded-xl bg-gradient-to-br from-lime-400 to-green-600">
          <span className="skew-x-12 text-3xl font-black text-black">N</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-950">Nexora</h2>
      </div>

      {/* Tabs */}
      <div className="mx-auto mb-8 flex w-full max-w-md rounded-full bg-gray-100 p-1">
        <button
          type="button"
          onClick={() => setActiveTab("signin")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
            isSignIn
              ? "bg-gradient-to-r from-green-700 to-green-500 text-white shadow-md"
              : "text-gray-700 hover:text-green-700"
          }`}
        >
          <UserRound size={18} />
          Sign In
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("signup")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
            !isSignIn
              ? "bg-gradient-to-r from-green-700 to-green-500 text-white shadow-md"
              : "text-gray-700 hover:text-green-700"
          }`}
        >
          <UserPlus size={18} />
          Create Account
        </button>
      </div>

      {/* Heading */}
      <div className="mb-7 text-center">
        <h2 className="text-2xl font-bold text-gray-950">
          {isSignIn ? "Sign In to Your Account" : "Create Your Account"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {isSignIn
            ? "Welcome back! Please login to continue."
            : "Join Nexora and start your shopping journey!"}
        </p>
      </div>

      {/* Form */}
      <div className="mx-auto w-full max-w-md">
        <form  onSubmit={handleSubmit}
        className="space-y-4">

          {/* Name */}
          {!isSignIn && (
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">
              <UserRound size={20} className="shrink-0 text-gray-700" />
              <input
              onChange={handleChange}
              value={formData.name}
              name="name"
                type="text"
                placeholder="Full Name"
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
          )}

          {/* Email */}
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">
            <Mail size={20} className="shrink-0 text-gray-700" />
            <input
            onChange={handleChange}
              value={formData.email}
              name="email"
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">
            <LockKeyhole size={20} className="shrink-0 text-gray-700" />
            <input
            onChange={handleChange}
              value={formData.Password}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-500 hover:text-green-700"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {/* Remember Me */}
          {isSignIn && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-gray-600">
                <input type="checkbox" className="accent-green-600" />
                Remember me
              </label>

              <button
                type="button"
                className="font-semibold text-green-700 hover:text-green-900"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-green-700 to-lime-500 py-4 font-bold text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            {isSignIn ? "Sign In" : "Create Account"}
            <ArrowRight size={20} />
          </button>
        </form>

        {/* Switch Account */}
        <p className="mt-8 text-center text-sm text-gray-500">
          {isSignIn
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() =>
              setActiveTab(isSignIn ? "signup" : "signin")
            }
            className="ml-1 font-bold text-green-700 hover:text-green-900"
          >
            {isSignIn ? "Create Account" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
