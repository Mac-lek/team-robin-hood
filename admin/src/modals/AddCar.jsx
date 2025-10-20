import { useEffect, useMemo, useRef, useState } from 'react';
import { FiTrash2, FiUpload, FiX, FiPlus } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

const TRANSMISSIONS = ['automatic', 'manual'];
const FUEL_TYPES = ['gasoline', 'diesel', 'electric', 'hybrid', 'other'];
const CAR_TYPES = ['sedan', 'suv', 'hatchback', 'truck', 'coupe', 'convertible', 'van', 'wagon', 'other'];
const TAG_TYPES = ['economy', 'business', 'luxury', 'family', 'lifestyle'];
const LOCATIONS = ['Ibadan', 'Ogun', 'Lekki', 'Ajah', 'Awoyaya', 'Mile 2', 'Ikeja', 'Lagos'];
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
  carType: 'sedan',
  tag: 'economy',
  location: 'Ibadan',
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
  carType: car?.carType ?? 'sedan',
  tag: car?.tag ?? 'economy',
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
  isLoading = false,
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

  const requiredFields = useMemo(() => {
    if (mode === 'create') {
      return ['make', 'model', 'year', 'color', 'licensePlate', 'vin', 'mileage', 'dailyRate', 'location', 'tag'];
    }
    return ['make', 'model', 'year', 'dailyRate', 'location', 'tag'];
  }, [mode]);

  const disabled = useMemo(() => {
    const requiredFilled = requiredFields.every((field) => {
      const value = form[field];
      return typeof value === 'number' ? true : Boolean(String(value || '').trim());
    });

    const missingPhotos = requiresPhoto && photos.length === 0;
    return submitting || isLoading || !requiredFilled || missingPhotos;
  }, [form, photos, submitting, requiresPhoto, requiredFields, isLoading]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (disabled) return;
    setSubmitting(true);
    setError('');

    try {
      const payload = {
        ...form,
        year: form.year ? Number(form.year) : undefined,
        mileage: form.mileage ? Number(form.mileage) : undefined,
        dailyRate: form.dailyRate ? Number(form.dailyRate) : undefined,
        photos: photos.length ? photos : undefined,
      };

      await onSubmit?.(payload);
      onClose?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save car';
      setError(message);
      onError?.(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="addcar-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" onClick={onClose} />
          <motion.form
            ref={dialogRef}
            onSubmit={handleSubmit}
            className="relative z-10 w-full max-w-4xl rounded-3xl bg-white shadow-2xl ring-1 ring-black/10"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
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
          {mode === 'edit' && isLoading && (
            <div className="rounded-xl border border-[#0C3B2E]/10 bg-[#0C3B2E]/5 px-4 py-3 text-sm text-[#0C3B2E]">
              Loading car details…
            </div>
          )}
          {/* Images Section */}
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

				{/* Always show upload button */}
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
			</div>
			</section>


          {/* Vehicle Details */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-[#0C3B2E] uppercase tracking-wide">
              Vehicle details
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <TextField label="Make" name="make" value={form.make} onChange={handleInputChange} placeholder="Toyota" required />
              <TextField label="Model" name="model" value={form.model} onChange={handleInputChange} placeholder="Camry" required />
              <TextField label="Year" name="year" value={form.year} onChange={handleNumericChange} placeholder="2020" required />
              <TextField label="Color" name="color" value={form.color} onChange={handleInputChange} placeholder="Blue" required />
              <TextField label="License Plate" name="licensePlate" value={form.licensePlate} onChange={handleInputChange} placeholder="ABC123" required />
              <TextField label="VIN" name="vin" value={form.vin} onChange={handleInputChange} placeholder="1HGCM82633A004352" required />
              <TextField label="Mileage" name="mileage" value={form.mileage} onChange={handleNumericChange} placeholder="15000" required />
              <TextField label="Daily Rate (NGN)" name="dailyRate" value={form.dailyRate} onChange={handleNumericChange} placeholder="50000" required />
              <SelectField label="Transmission" name="transmission" value={form.transmission} onChange={handleInputChange} options={TRANSMISSIONS} />
              <SelectField label="Fuel Type" name="fuelType" value={form.fuelType} onChange={handleInputChange} options={FUEL_TYPES} />
              <SelectField label="Car Type" name="carType" value={form.carType} onChange={handleInputChange} options={CAR_TYPES} />
              <SelectField label="Tag" name="tag" value={form.tag} onChange={handleInputChange} options={TAG_TYPES} />
              <SelectField label="Location" name="location" value={form.location} onChange={handleInputChange} options={LOCATIONS} />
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
                placeholder="Well-maintained sedan"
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
              {submitting ? 'Saving...' : 'Save Vehicle'}
            </button>
          </div>
        </footer>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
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
