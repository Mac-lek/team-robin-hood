import { useEffect, useMemo, useRef, useState } from 'react';
import { FiTrash2, FiUpload, FiX, FiPlus } from 'react-icons/fi';

const TRANSMISSIONS = ['automatic', 'manual'];
const FUEL_TYPES = ['gasoline', 'diesel', 'electric', 'hybrid', 'other'];
const CAR_TYPES = ['sedan', 'suv', 'hatchback', 'truck', 'coupe', 'convertible', 'van', 'wagon', 'other'];
const TAGS = ['economy', 'business', 'luxury', 'family', 'lifestyle'];
const STATUSES = ['available', 'unavailable', 'maintenance'];

const INITIAL_FORM = {
  make: '',
  model: '',
  year: '',
  color: '',
  licensePlate: '',
  vin: '',
  mileage: '',
  transmission: 'automatic',
  fuelType: 'gasoline',
  dailyRate: '',
  weeklyRate: '',
  monthlyRate: '',
  carType: 'sedan',
  tag: 'economy',
  status: 'available',
  location: '',
  description: '',
};

const toFormState = (car) => ({
  make: car?.make ?? '',
  model: car?.model ?? '',
  year: car?.year?.toString?.() ?? '',
  color: car?.color ?? '',
  licensePlate: car?.licensePlate ?? '',
  vin: car?.vin ?? '',
  mileage: car?.mileage?.toString?.() ?? '',
  transmission: car?.transmission ?? 'automatic',
  fuelType: car?.fuelType ?? 'gasoline',
  dailyRate: car?.dailyRate?.toString?.() ?? '',
  weeklyRate: car?.weeklyRate?.toString?.() ?? '',
  monthlyRate: car?.monthlyRate?.toString?.() ?? '',
  carType: car?.carType ?? 'sedan',
  tag: car?.tag ?? 'economy',
  status: car?.status ?? 'available',
  location: car?.location ?? '',
  description: car?.description ?? '',
});

export default function AddCarModal({
  isOpen,
  onClose,
  onSubmit,
  onError,
  mode = 'create',
  initialCar,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const dialogRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setForm(INITIAL_FORM);
      setPhotos([]);
      setError('');
      setSubmitting(false);
      return;
    }
    if (mode === 'edit' && initialCar) {
      setForm(toFormState(initialCar));
    } else {
      setForm(INITIAL_FORM);
    }
    setPhotos([]);
    setError('');
    setSubmitting(false);
    const onKey = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
  window.addEventListener('keydown', onKey);
  setTimeout(() => dialogRef.current?.focus(), 0);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, mode, initialCar]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumericChange = (event) => {
    const { name, value } = event.target;
    if (!value || /^\d*$/.test(value)) {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const total = photos.length + files.length;
    if (total > 5) {
      setError('You can upload up to 5 photos.');
      return;
    }
    setPhotos((prev) => [...prev, ...files]);
    setError('');
  };

  const removePhoto = (index) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const previews = useMemo(
    () => photos.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [photos]
  );

  useEffect(() => {
    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [previews]);

  const requiresPhoto = mode === 'create';

  const disabled = useMemo(() => {
    const requiredFilled =
      form.make.trim() &&
      form.model.trim() &&
      form.year.trim() &&
      form.color.trim() &&
      form.licensePlate.trim() &&
      form.vin.trim() &&
      form.mileage.trim() &&
      form.dailyRate.trim() &&
      form.location.trim();
    const missingPhotos = requiresPhoto && photos.length === 0;
    return submitting || !requiredFilled || missingPhotos;
  }, [form, photos, submitting, requiresPhoto]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (disabled) return;
    setSubmitting(true);
    setError('');
    try {
      await onSubmit?.({
        ...form,
        photos: photos.length ? photos : undefined,
      });
      onClose?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save car';
      setError(message);
      onError?.(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="addcar-title"
    >
      <div className="absolute inset-0" onClick={onClose} />
      <form
        ref={dialogRef}
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-4xl rounded-3xl bg-white shadow-2xl ring-1 ring-black/10"
      >
        <header className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 id="addcar-title" className="text-lg font-semibold text-[#0C3B2E]">
            {mode === 'edit' ? 'Edit Vehicle' : 'Add New Vehicle'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>
        </header>

        <div className="max-h-[80vh] overflow-y-auto px-6 py-5 space-y-6">
          <section>
            <h3 className="text-sm font-semibold text-[#0C3B2E] uppercase tracking-wide">
              Vehicle photos
            </h3>
            <p className="text-xs text-gray-500 mb-3">
              Upload up to 5 images. The first photo will be used as the cover image.
            </p>
            <div className="flex flex-wrap gap-4">
              {previews.map((preview, index) => (
                <div
                  key={index}
                  className="relative h-24 w-32 overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                >
                  <img
                    src={preview.url}
                    alt={`Car preview ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                    aria-label="Remove photo"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              ))}

              {photos.length < 5 && (
                <label className="flex h-24 w-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 text-sm text-gray-500 hover:border-[#0C3B2E]/50 hover:text-[#0C3B2E]">
                  <FiUpload />
                  <span className="text-xs font-semibold uppercase">Upload</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={handleFileChange}
                  />
                </label>
              )}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-[#0C3B2E] uppercase tracking-wide">
              Vehicle details
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <TextField label="Make" name="make" value={form.make} onChange={handleInputChange} placeholder="Toyota" required />
              <TextField label="Model" name="model" value={form.model} onChange={handleInputChange} placeholder="Corolla" required />
              <TextField label="Year" name="year" value={form.year} onChange={handleNumericChange} placeholder="2024" required />
              <TextField label="Color" name="color" value={form.color} onChange={handleInputChange} placeholder="Pearl White" required />
              <TextField label="License Plate" name="licensePlate" value={form.licensePlate} onChange={handleInputChange} placeholder="ABC-1234" required />
              <TextField label="VIN" name="vin" value={form.vin} onChange={handleInputChange} placeholder="1HGCM82633A123456" required />
              <TextField label="Mileage" name="mileage" value={form.mileage} onChange={handleNumericChange} placeholder="53000" required />
              <TextField label="Daily Rate (USD)" name="dailyRate" value={form.dailyRate} onChange={handleNumericChange} placeholder="85" required />
              <TextField label="Weekly Rate (USD)" name="weeklyRate" value={form.weeklyRate} onChange={handleNumericChange} placeholder="520" />
              <TextField label="Monthly Rate (USD)" name="monthlyRate" value={form.monthlyRate} onChange={handleNumericChange} placeholder="1900" />
              <SelectField label="Transmission" name="transmission" value={form.transmission} onChange={handleInputChange} options={TRANSMISSIONS} />
              <SelectField label="Fuel Type" name="fuelType" value={form.fuelType} onChange={handleInputChange} options={FUEL_TYPES} />
              <SelectField label="Car Type" name="carType" value={form.carType} onChange={handleInputChange} options={CAR_TYPES} />
              <SelectField label="Tag" name="tag" value={form.tag} onChange={handleInputChange} options={TAGS} />
              <SelectField label="Status" name="status" value={form.status} onChange={handleInputChange} options={STATUSES} />
              <TextField label="Location" name="location" value={form.location} onChange={handleInputChange} placeholder="Lagos, NG" required />
            </div>
            <div className="space-y-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleInputChange}
                rows={4}
                placeholder="Highlight key features, packages, and rental notes..."
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#0C3B2E] focus:outline-none focus:ring-2 focus:ring-[#0C3B2E]/30"
              />
            </div>
          </section>

          {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}
        </div>

        <footer className="flex items-center justify-between gap-4 border-t border-gray-100 px-6 py-4">
          <div className="text-xs text-gray-500">
            All fields marked with <span className="text-[#0C3B2E] font-semibold">*</span> are required.
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={disabled}
              className="inline-flex items-center gap-2 rounded-full bg-[#0C3B2E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0A3428] disabled:opacity-60"
            >
              <FiPlus size={16} />
              {submitting ? 'Saving...' : 'Save vehicle'}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}

function TextField({ label, name, value, onChange, placeholder, required }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
        {required ? <span className="text-[#0C3B2E]"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#0C3B2E] focus:outline-none focus:ring-2 focus:ring-[#0C3B2E]/30"
        required={required}
      />
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm capitalize focus:border-[#0C3B2E] focus:outline-none focus:ring-2 focus:ring-[#0C3B2E]/30"
      >
        {options.map((option) => (
          <option key={option} value={option} className="capitalize">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
