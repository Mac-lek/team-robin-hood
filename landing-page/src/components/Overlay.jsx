import { useRef, useState, useMemo } from "react";
import { FaCalendar, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function todayISO() {
  const d = new Date();
  // Get local date in YYYY-MM-DD (no timezone shift)
  const pad = (n) => String(n).padStart(2, "0");
  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  return `${yyyy}-${mm}-${dd}`;
}

function DateField({
  id,
  label,
  placeholder = "Sep 25, 2021",
  value = "",
  onChange,
  min,
  max,
  error,
  required,
}) {
  const inputRef = useRef(null);

  const openPicker = () => {
    const el = inputRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") el.showPicker();
    else el.focus();
  };

  const display = value
    ? new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }).format(new Date(value))
    : "";

  return (
    <div className="flex flex-col gap-5">
      <label htmlFor={id} className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative" onClick={openPicker}>
        <input
          type="text"
          readOnly
          value={display}
          placeholder={placeholder}
          className={`w-full rounded-md border px-10 py-2 outline-none focus:ring-2 cursor-pointer z-0 ${
            error ? "border-red-500 focus:ring-red-300" : "focus:ring-[#C9A36A]"
          }`}
          aria-hidden="true"
          tabIndex={-1}
        />
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-0">
          <FaCalendar />
        </span>

        <input
          ref={inputRef}
          id={id}
          type="date"
          value={value}
          min={min}
          max={max}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          aria-invalid={!!error}
          required={required}
        />
      </div>

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}


function DatalistAddressField({
  id,
  label,
  value,
  onChange,
  placeholder = "Airport, city or address",
  required,
  options = [],
}) {
  const listId = `${id}-list`;
  return (
	<>
	  <label htmlFor={id} className="text-sm font-semibold text-gray-700">
		{label} {required && <span className="text-red-500">*</span>}
	  </label>
	  <div className="relative">
		<input
		  id={id}
		  list={listId}
		  type="text"
		  value={value}
		  onChange={(e) => onChange(e.target.value)}
		  placeholder={placeholder}
		  className="w-full h-11 rounded-md border pl-10 pr-3 outline-none focus:ring-2 focus:ring-[#C9A36A]"
		  autoComplete="off"
		  required={required}
		/>
		<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
		  <FaSearch />
		</span>
		<datalist id={listId}>
		  {options.map((opt) => (
			<option key={opt} value={opt} />
		  ))}
		</datalist>
	  </div>
	</>
  );
}


export function BookingForm() {
  const [pickupAt, setPickupAt] = useState("");
  const [dropoffAt, setDropoffAt] = useState("");
  const navigate = useNavigate();
	const [pickupAddress, setPickupAddress] = useState("");
	const [dropoffAddress, setDropoffAddress] = useState("");
  const minPickup = todayISO();
  const minDropoff = pickupAt || todayISO();
	const CITY_OPTIONS = [
		"Ibadan",
		"Ogun",
		"Lekki",
		"Ajah",
		"Awoyaya",
		"Mile 2",
		"Ikeja",
		"Lagos",
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!isValid) return;
		
		// Get form values
		const params = new URLSearchParams({
			pickupLocation: pickupAddress,
			dropoffLocation: dropoffAddress || pickupAddress,
			pickupDate: pickupAt,
			dropoffDate: dropoffAt
		});

		// Navigate to the cars page with search params
		 window.location.href = `${import.meta.env.VITE_APP_URL}/cars?${params.toString()}`;
	};
  const handlePickupChange = (v) => {
    setPickupAt(v);
    if (dropoffAt && v && dropoffAt < v) {
      setDropoffAt(v);
    }
  };

  // Errors
  const pickupError =
    pickupAt && pickupAt < minPickup ? "Pick up date cannot be in the past." : "";

  const dropoffError =
    dropoffAt && pickupAt && dropoffAt < pickupAt
      ? "Drop off date cannot be earlier than pick up date."
      : "";

  const isValid =
    pickupAddress &&
    dropoffAddress &&
    pickupAt &&
    dropoffAt &&
    pickupAt >= minPickup &&
    dropoffAt >= pickupAt &&
    !pickupError &&
    !dropoffError;


  return (
    <motion.form
      className="w-full rounded-2xl bg-white py-4 md:py-5 shadow-xl ring-1 ring-black/5"
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-[90%] mx-auto grid md:grid-cols-5 gap-3">
        <div className="flex flex-col gap-5">
          <DatalistAddressField
            id="pickup-address"
            label="Pick Up Address"
            value={pickupAddress}
            onChange={setPickupAddress}
            options={CITY_OPTIONS}
            required
          />
        </div>

        {/* Pick Up Date */}
        <DateField
          id="pickup-date"
          label="Pick Up Date"
          placeholder="Sep 25, 2021"
          value={pickupAt}
          onChange={handlePickupChange}
          min={minPickup}
          error={pickupError}
          required
        />

        {/* Drop Off Address */}
        <div className="flex flex-col gap-5">
			<DatalistAddressField
				id="dropoff-address"
				label="Drop Off Address"
				value={dropoffAddress}
				onChange={setDropoffAddress}
				options={CITY_OPTIONS}
				required
			/>
        </div>

        {/* Drop Off Date */}
        <DateField
          id="dropoff-date"
          label="Drop Off Date"
          placeholder="Sep 25, 2021"
          value={dropoffAt}
          onChange={setDropoffAt}
          min={minDropoff}
          error={dropoffError}
          required
        />

        <div className="flex items-end">
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full rounded-lg whitespace-nowrap text-white ${
              isValid
                ? "bg-[#C9A36A] hover:bg-[#b99757]"
                : "bg-gray-300 cursor-not-allowed"
            }`}
            aria-disabled={!isValid}
          >
            Show Cars
          </button>
        </div>
      </div>
    </motion.form>
  );
}

export function Overlay() {
  return (
    <div className="hidden lg:block">
      <div className="">
        <BookingForm />
      </div>
    </div>
  );
}
