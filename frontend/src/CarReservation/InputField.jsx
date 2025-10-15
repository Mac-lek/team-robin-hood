import { useEffect, useMemo, useState } from "react";
import AutoChoiceModal from "../modals/AutoChoiceModal";
import { getStoredCustomer } from "../utils/auth";

const baseForm = {
  fullName: "",
  email: "",
  nationality: "",
  stateOfOrigin: "",
  drivingLicenseNumber: "",
  passportId: "",
  gender: "",
  phoneNumber: "",
  dateOfBirth: "",
};

const derivePrefill = (authUser, initialFormData) => {
  const form = { ...baseForm, ...(initialFormData || {}) };
  if (authUser) {
    const fullName = [authUser.firstName, authUser.lastName].filter(Boolean).join(" ");
    form.fullName = form.fullName || fullName;
    form.email = form.email || authUser.email || "";
    form.phoneNumber = form.phoneNumber || authUser.phoneNumber || "";
    form.drivingLicenseNumber = form.drivingLicenseNumber || authUser.driverLicenseNumber || "";
    form.dateOfBirth = form.dateOfBirth || authUser.dateOfBirth || "";
  }
  return form;
};

const InputField = ({
  selectedCar,
  reservationWindow,
  initialFormData,
  onRequestAuth,
  onAccountProceed,
  onGuestProceed,
  onCancel,
}) => {
  const initialAuth = useMemo(() => getStoredCustomer(), []);
  const [authUser, setAuthUser] = useState(initialAuth);
  const [form, setForm] = useState(() => derivePrefill(initialAuth, initialFormData));
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [guestPreferred, setGuestPreferred] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
      const stored = getStoredCustomer();
      setAuthUser(stored);
    };
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  useEffect(() => {
    setForm((prev) => {
      const merged = { ...prev };
      const derived = derivePrefill(authUser, initialFormData);
      Object.keys(baseForm).forEach((key) => {
        if (!prev[key] && derived[key]) {
          merged[key] = derived[key];
        }
      });
      return merged;
    });
  }, [authUser, initialFormData]);

  const isAuthenticated = Boolean(authUser);

  const formattedDates = useMemo(() => {
    if (!reservationWindow?.pickupAt) return null;
    const start = new Date(reservationWindow.pickupAt);
    const end = reservationWindow.dropoffAt ? new Date(reservationWindow.dropoffAt) : null;
    return `${start.toLocaleDateString()}${end ? ` → ${end.toLocaleDateString()}` : ""}`;
  }, [reservationWindow]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, "");
    handleChange("phoneNumber", digitsOnly);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = "Phone number is required.";
    if (!form.drivingLicenseNumber.trim()) nextErrors.drivingLicenseNumber = "Driving license is required.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCar) return;
    if (!validate()) return;

    if (isAuthenticated) {
      setGuestPreferred(false);
      onAccountProceed?.(form);
      return;
    }
    setShowModal(true);
  };

  const handleGuestChoice = () => {
    setGuestPreferred(true);
    setShowModal(false);
    onGuestProceed?.(form);
  };

  return (
    <section className="pt-10 pb-40 md:pb-30 ">
      <div className="bg-[#e2e2e2] px-8 py-4 mb-15 rounded-lg text-center max-w-[60%] md:max-w-[40%] mx-auto">
        <h2 className="font-semibold text-2xl sm:text-3xl lg:text-4xl pb-2">Great choice !!!</h2>
        <p className="text-sm sm:text-base">Kindly fill in your details</p>
      </div>

      <div className="flex justify-center items-center mb-10 md:mb-14 bg-[#e2dede] font-medium rounded-sm w-[160px] h-[38px] md:w-[182px] md:h-[43px] p-[10px] mx-auto md:mx-0 md:ml-[10%]">
        <p className="text-[17px]">When and Where</p>
      </div>

      {showModal && (
        <AutoChoiceModal
          onClose={() => setShowModal(false)}
          onContinueAsGuest={handleGuestChoice}
          onRequestAuth={() => {
            setShowModal(false);
            onRequestAuth?.(form);
          }}
        />
      )}

      <div className="mx-auto mb-8 max-w-[80%] rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
        {selectedCar ? (
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-[#064F3B]">
              {selectedCar.year} {selectedCar.make} {selectedCar.model}
            </h3>
            <p className="text-sm text-[#064F3B]/70">
              {selectedCar.location || "Pickup location confirmed during reservation."}
            </p>
            {formattedDates ? (
              <p className="text-xs text-[#064F3B]/60">Requested dates: {formattedDates}</p>
            ) : null}
            <p className="text-xs text-[#064F3B]/60">
              Daily Rate:{" "}
              {new Intl.NumberFormat(undefined, {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(Number(selectedCar.dailyRate || 0))}
            </p>
          </div>
        ) : (
          <p className="text-sm text-[#064F3B]/70">
            Complete the booking form to reserve your preferred ride. You can continue as a guest or
            create an account later to upgrade your reservation.
          </p>
        )}
        {guestPreferred && !isAuthenticated ? (
          <p className="mt-3 rounded-md bg-[#09E9AC]/15 px-3 py-2 text-xs text-[#064F3B]">
            You’re continuing as a guest. You’ll have a limited window to create an account and secure
            this reservation permanently.
          </p>
        ) : null}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 max-w-[80%] md:max-w-[80%] mx-auto md:mt-10"
      >
        <Field
          label="Full Name"
          value={form.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          error={errors.fullName}
          placeholder="Enter your full name"
        />

        <Field
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={errors.email}
          placeholder="Enter your email"
        />

        <Field
          label="Nationality"
          value={form.nationality}
          onChange={(e) => handleChange("nationality", e.target.value)}
          placeholder="Enter your nationality"
        />

        <Field
          label="State of Origin"
          value={form.stateOfOrigin}
          onChange={(e) => handleChange("stateOfOrigin", e.target.value)}
          placeholder="Enter your state of origin"
        />

        <Field
          label="Valid Driving License"
          value={form.drivingLicenseNumber}
          onChange={(e) => handleChange("drivingLicenseNumber", e.target.value)}
          error={errors.drivingLicenseNumber}
          placeholder="Enter license number"
        />

        <Field
          label="International Passport ID"
          value={form.passportId}
          onChange={(e) => handleChange("passportId", e.target.value)}
          placeholder="Enter passport ID"
        />

        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">Gender</label>
          <select
            value={form.gender}
            onChange={(e) => handleChange("gender", e.target.value)}
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <Field
          label="Phone Number"
          type="tel"
          value={form.phoneNumber}
          onChange={(e) => handlePhoneChange(e.target.value)}
          error={errors.phoneNumber}
          placeholder="Enter phone number"
        />

        <Field
          label="Date of Birth"
          type="date"
          value={form.dateOfBirth}
          onChange={(e) => handleChange("dateOfBirth", e.target.value)}
        />

        <div className="md:col-span-2 mt-6 flex justify-center md:justify-start gap-5 md:gap-10">
          <button
            type="submit"
            className="w-[127px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            Save
          </button>
          <button
            type="button"
          onClick={() => onCancel?.()}
            className="w-[127px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] border rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

const Field = ({ label, type = "text", value, onChange, error, placeholder }) => (
  <div>
    <label className="block text-sm font-semibold text-[#344f1f] mb-2">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A] ${
        error ? "border border-red-500" : ""
      }`}
    />
    {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
  </div>
);

export default InputField;
