import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

const toDateTimeLocal = (value) => {
  if (!value) return "";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  const tzOffset = parsed.getTimezoneOffset() * 60000;
  const local = new Date(parsed.getTime() - tzOffset);
  return local.toISOString().slice(0, 16);
};

const toIsoString = (value) => {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString();
};

const EditReservationModal = ({ isOpen, reservation, onClose, onSubmit, isSubmitting }) => {
  const [formState, setFormState] = useState({
    startDate: "",
    endDate: "",
    pickupLocation: "",
    dropoffLocation: "",
    specialRequests: "",
  });

  const initialState = useMemo(
    () => ({
      startDate: toDateTimeLocal(reservation?.startDate),
      endDate: toDateTimeLocal(reservation?.endDate),
      pickupLocation: reservation?.pickupLocation || "",
      dropoffLocation: reservation?.dropoffLocation || "",
      specialRequests: reservation?.specialRequests || "",
    }),
    [reservation]
  );

  useEffect(() => {
    if (isOpen && reservation) {
      setFormState(initialState);
    }
  }, [isOpen, reservation, initialState]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!reservation) return;

    const payload = {};

    if (formState.startDate && formState.startDate !== initialState.startDate) {
      payload.startDate = toIsoString(formState.startDate);
    }
    if (formState.endDate && formState.endDate !== initialState.endDate) {
      payload.endDate = toIsoString(formState.endDate);
    }

    if (formState.pickupLocation.trim() !== initialState.pickupLocation.trim()) {
      payload.pickupLocation = formState.pickupLocation.trim();
    }
    if (formState.dropoffLocation.trim() !== initialState.dropoffLocation.trim()) {
      payload.dropoffLocation = formState.dropoffLocation.trim();
    }
    if (formState.specialRequests !== initialState.specialRequests) {
      payload.specialRequests = formState.specialRequests;
    }

    if (!Object.keys(payload).length) {
      toast.info("No changes detected.");
      return;
    }

    onSubmit?.(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <h2 className="text-xl font-semibold text-[#064F3B]">Edit Reservation</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl leading-none text-[#064F3B]/70 hover:text-[#064F3B]"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#064F3B]">Start Date &amp; Time</label>
              <input
                type="datetime-local"
                name="startDate"
                value={formState.startDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm text-[#064F3B] focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#064F3B]">End Date &amp; Time</label>
              <input
                type="datetime-local"
                name="endDate"
                value={formState.endDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm text-[#064F3B] focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#064F3B]">Pickup Location</label>
              <input
                type="text"
                name="pickupLocation"
                value={formState.pickupLocation}
                onChange={handleChange}
                placeholder="Enter pickup location"
                className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm text-[#064F3B] focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#064F3B]">Dropoff Location</label>
              <input
                type="text"
                name="dropoffLocation"
                value={formState.dropoffLocation}
                onChange={handleChange}
                placeholder="Enter dropoff location"
                className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm text-[#064F3B] focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#064F3B]">Special Requests</label>
            <textarea
              name="specialRequests"
              value={formState.specialRequests}
              onChange={handleChange}
              rows={4}
              placeholder="Provide any special instructions or needs"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm text-[#064F3B] focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A]"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 md:flex-row md:justify-end md:gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full md:w-auto rounded-lg border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full md:w-auto rounded-lg bg-[#C9A36A] px-5 py-2 text-sm font-semibold text-white shadow-sm transition ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:bg-[#b99757]"
              }`}
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditReservationModal;
