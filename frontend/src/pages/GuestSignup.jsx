import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext";

export default function CompleteGuestSignup() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const token = searchParams.get("token");
  const carId = searchParams.get("id");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/complete-guest-signup`,
        {
        password,
        token,
        }
      );

      toast.success("Account created successfully!");
      const { token: accessToken, user } = res.data || {};

      if (accessToken && user) {
        login(user, accessToken);
      }

      localStorage.removeItem("guestSignupToken");
      const storedReservationRaw = localStorage.getItem("reservation");
      if (storedReservationRaw) {
        try {
          const parsedReservation = JSON.parse(storedReservationRaw);
          if (parsedReservation && parsedReservation.signupToken) {
            delete parsedReservation.signupToken;
            localStorage.setItem("reservation", JSON.stringify(parsedReservation));
          }
        } catch (storageError) {
          console.error("Failed to sanitize reservation cache:", storageError);
        }
      }

      if (carId) {
        navigate(`/checkout?id=${carId}`);
      } else {
        navigate("/checkout");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
        <h2 className="text-2xl font-semibold mb-4">Complete Your Signup</h2>
        <p className="text-sm text-gray-600 mb-6">
          We just need a password so we can keep your reservation and payment details safe.
          This lets you come back to pay, track your booking, and access receipts in one place.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-[#C9A36A] outline-none"
          />
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-[#C9A36A] outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#C9A36A] hover:bg-[#b99757] text-white py-2 rounded-md font-semibold"
          >
            {loading ? "Creating account..." : "Complete Signup"}
          </button>
        </form>
      </div>
    </section>
  );
}
