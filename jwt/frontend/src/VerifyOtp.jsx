import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import ApiContext from "./ApiContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function VerifyOtp() {
  const api = useContext(ApiContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");

  // Zod schema for validation
  const schema = z.object({
    otp: z
      .string()
      .length(6, "OTP must be 6 digits")
      .regex(/^\d+$/, "OTP must contain only numbers"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  // Get email from location state or localStorage
  const email = location.state?.email || localStorage.getItem("pendingEmail");

  // If no email, redirect to login
  if (!email) {
    navigate("/login", { replace: true });
    return null;
  }

  const onSubmit = (data) => {
    setError("");
    // Submit OTP to API
    fetch(`${api.url}/auth/activate`, {
      method: "POST",
      headers: {
        apikey: api.key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        otp: data.otp,
      }),
    })
      .then(async (result) => {
        if (result.status === 200) {
          // Clear pending email from localStorage
          localStorage.removeItem("pendingEmail");
          alert("Email verified successfully! You can now login.");
          navigate("/login", { replace: true });
        } else {
          const json = await result.json();
          setError(json.message || "Invalid OTP. Please try again.");
        }
      })
      .catch((err) => {
        setError("Something went wrong. Please try again.");
        console.error(err);
      });
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-md rounded-md space-y-6">
      <h2 className="text-2xl font-bold text-center mb-6">Verify Your Email</h2>

      <p className="text-center text-gray-600 mb-4">
        We've sent a 6-digit code to <strong>{email}</strong>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* OTP Input */}
        <div>
          <label className="block mb-1 font-semibold" htmlFor="otp">
            Enter OTP Code
          </label>
          <input
            id="otp"
            type="text"
            placeholder="000000"
            maxLength="6"
            {...register("otp")}
            className={`w-full px-3 py-2 border rounded text-center text-2xl tracking-widest ${
              errors.otp ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.otp && (
            <p className="text-red-500 text-sm mt-1">{errors.otp.message}</p>
          )}
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm">
            {error}
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Verify Email
        </button>

        {/* Go back to login */}
        <button
          type="button"
          onClick={() => navigate("/login", { replace: true })}
          className="w-full bg-gray-400 text-white py-2 rounded hover:bg-gray-500 transition"
        >
          Back to Login
        </button>
      </form>
    </div>
  );
}
