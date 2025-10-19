import { useEffect, useMemo, useState } from "react";
import { FaTimes } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

const emptyForm = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  dateOfBirth: "",
};

const EditProfileModal = ({ isOpen, onClose, initialValues, onSuccess }) => {
  const { token, updateUser, user } = useAuth();
  const safeInitial = initialValues ?? {};
  const mergedInitial = useMemo(() => {
    const source = Object.keys(safeInitial).length ? safeInitial : user ?? {};
    return {
      firstName: source.firstName || "",
      lastName: source.lastName || "",
      phoneNumber: source.phoneNumber || "",
      dateOfBirth: source.dateOfBirth || "",
    };
  }, [safeInitial, user]);

  const [form, setForm] = useState(mergedInitial);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(mergedInitial);
    }
  }, [isOpen, mergedInitial]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!token) {
      toast.error("Please sign in to update your profile.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        firstName: form.firstName.trim() || undefined,
        lastName: form.lastName.trim() || undefined,
        phoneNumber: form.phoneNumber.trim() || undefined,
        dateOfBirth: form.dateOfBirth || undefined,
      };

      const { data } = await axios.put(`${API_BASE_URL}/api/user/profile`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const updatedUser = data?.user || {
        ...user,
        ...payload,
      };

      updateUser(updatedUser);
      toast.success(data?.message || "Profile updated successfully.");
      onSuccess?.(updatedUser);
      onClose();
    } catch (error) {
      console.error("Failed to update profile:", error);
      const message =
        error.response?.data?.message || error.response?.data?.error || "Unable to update profile.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-xl rounded-2xl border border-[#064F3B]/10 bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-[#064F3B]/60 transition hover:text-[#064F3B]"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </button>

        <header className="mb-6">
          <h2 className="text-2xl font-semibold text-[#064F3B]">Edit Profile</h2>
          <p className="text-sm text-[#064F3B]/70">
            Keep your information up to date for a faster checkout experience.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <FormField
            label="First name"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            autoComplete="given-name"
          />
          <FormField
            label="Last name"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            autoComplete="family-name"
          />
          <FormField
            label="Phone number"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            autoComplete="tel"
          />
          <FormField
            label="Date of birth"
            name="dateOfBirth"
            type="date"
            value={form.dateOfBirth ? form.dateOfBirth.split("T")[0] : ""}
            onChange={handleChange}
          />

          <div className="mt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#064F3B]/30 px-5 py-2 text-sm font-semibold text-[#064F3B]/80 transition hover:border-[#064F3B] hover:bg-[#064F3B]/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#C9A36A] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#b99757] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FormField = ({ label, name, value, onChange, type = "text", autoComplete }) => (
  <label className="block text-sm font-medium text-[#064F3B]/80">
    {label}
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      className="mt-1 w-full rounded-xl border border-[#064F3B]/20 bg-white px-4 py-2 text-sm text-[#064F3B] outline-none transition focus:border-[#064F3B] focus:ring-2 focus:ring-[#064F3B]/30"
    />
  </label>
);

export default EditProfileModal;
