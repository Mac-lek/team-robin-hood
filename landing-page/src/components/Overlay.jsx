import { useRef, useState, useMemo } from "react";
import { FaCalendar, FaSearch } from "react-icons/fa";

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

export function BookingForm() {
  const [pickupAt, setPickupAt] = useState("");
  const [dropoffAt, setDropoffAt] = useState("");
	const [pickupAddress, setPickupAddress] = useState("");
	const [dropoffAddress, setDropoffAddress] = useState("");
  const minPickup = todayISO();
  const minDropoff = pickupAt || todayISO();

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

  const onSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    console.log({ pickupAt, dropoffAt, dropoffAddress, pickupAddress });
  };

  return (
    <form
      className="w-full rounded-2xl bg-white py-4 md:py-5 shadow-xl ring-1 ring-black/5"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="max-w-[90%] mx-auto grid md:grid-cols-5 gap-3">
        <div className="flex flex-col gap-5">
          <label className="text-sm font-semibold text-gray-700">Pick Up Address<span className="text-red-500">*</span></label>
          <div className="relative">
            <input
              type="text"
              value={pickupAddress}
              onChange={(e) => setPickupAddress(e.target.value)}
              placeholder="Airport, city or address"
              className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
            />
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <FaSearch />
            </span>
          </div>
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
          <label className="text-sm font-semibold text-gray-700">Drop Off Address<span className="text-red-500">*</span></label>
          <div className="relative">
            <input
              type="text"
              value={dropoffAddress}
              onChange={(e) => setDropoffAddress(e.target.value)}
              placeholder="Airport, city or address"
              className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
            />
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <FaSearch />
            </span>
          </div>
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
    </form>
  );
}

export function Overlay() {
  return (
    <div className="hidden lg:block sticky top-28 z-20">
      <div className="absolute -top-5 left-0 right-0">
        <BookingForm />
      </div>
    </div>
  );
}
