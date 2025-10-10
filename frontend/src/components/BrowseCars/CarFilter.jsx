import { useRef } from "react";
import { FaCalendar, FaSearch } from "react-icons/fa";

function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const COL_WRAPPER =
  "flex-none shrink-0 min-w-[280px] snap-start md:flex-auto md:min-w-0 md:shrink";
const ROW_WRAPPER =
  "flex overflow-x-auto snap-x snap-mandatory gap-3 px-3 md:px-0 " +
  "md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:gap-3 md:overflow-visible";

function DateField({
  id,
  label,
  placeholder = "Sep 25, 2025",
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
    <div className={`${COL_WRAPPER} flex flex-col gap-2`}>
      <label htmlFor={id} className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative" onClick={openPicker}>
        <input
          type="text"
          readOnly
          value={display}
          placeholder={placeholder}
          className={`w-full h-11 rounded-md border pl-10 pr-3 outline-none focus:ring-2 cursor-pointer z-0 ${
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

export function BookingForm({
  pickupAddress,
  setPickupAddress,
  dropoffAddress,
  setDropoffAddress,
  pickupAt,
  setPickupAt,
  dropoffAt,
  setDropoffAt,
  onApply,
}) {
  const minPickup = todayISO();
  const minDropoff = pickupAt || todayISO();

  const handlePickupChange = (v) => {
    setPickupAt(v);
    if (dropoffAt && v && dropoffAt < v) setDropoffAt(v);
  };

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
    onApply?.({ pickupAddress, dropoffAddress, pickupAt, dropoffAt });
  };

  return (
    <form
      className="w-full rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="max-w-[100%] mx-auto">
        <div className={ROW_WRAPPER}>
          <div className={`${COL_WRAPPER} flex flex-col gap-2`}>
            <label className="text-sm font-semibold text-gray-700">
              Pick Up Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={pickupAddress}
                onChange={(e) => setPickupAddress(e.target.value)}
                placeholder="Airport, city or address"
                className="w-full h-11 rounded-md border pl-10 pr-3 outline-none focus:ring-2 focus:ring-[#C9A36A]"
              />
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <FaSearch />
              </span>
            </div>
          </div>

          <DateField
            id="pickup-date"
            label="Pick Up Date"
            value={pickupAt}
            onChange={handlePickupChange}
            min={minPickup}
            error={pickupError}
            required
          />

          <div className={`${COL_WRAPPER} flex flex-col gap-2`}>
            <label className="text-sm font-semibold text-gray-700">
              Drop Off Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={dropoffAddress}
                onChange={(e) => setDropoffAddress(e.target.value)}
                placeholder="Airport, city or address"
                className="w-full h-11 rounded-md border pl-10 pr-3 outline-none focus:ring-2 focus:ring-[#C9A36A]"
              />
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <FaSearch />
              </span>
            </div>
          </div>

          <DateField
            id="dropoff-date"
            label="Drop Off Date"
            value={dropoffAt}
            onChange={setDropoffAt}
            min={minDropoff}
            error={dropoffError}
            required
          />

          <div className={`${COL_WRAPPER} flex flex-col gap-2`}>
            <label className="text-sm font-semibold text-transparent select-none">
              Submit
            </label>
            <button
              type="submit"
              disabled={!isValid}
              className={`h-11 w-full rounded-lg whitespace-nowrap text-white ${
                isValid ? "bg-[#C9A36A] hover:bg-[#b99757]" : "bg-gray-300 cursor-not-allowed"
              }`}
              aria-disabled={!isValid}
            >
              Update Search
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
