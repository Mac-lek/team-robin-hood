import { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { fetchCars, updateCar } from '../services/cars';

const FALLBACK_IMAGES = ['/Car1.png', '/Car2.png', '/Car3.png'];

function formatCurrency(value) {
  if (value === null || value === undefined) return 'N/A';
  const number = Number(value);
  if (Number.isNaN(number)) return value;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(number);
}

function CarCard({ car, onStatusChange, onEdit, onDelete, busy }) {
  const photos = car.photos && car.photos.length ? car.photos : FALLBACK_IMAGES;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!photos || photos.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [photos]);

  return (
    <div className="flex flex-col gap-6 rounded-[32px] bg-white p-6 shadow-lg md:flex-row">
      <div className="relative w-full overflow-hidden rounded-[28px] md:w-[40%]">
        <img
          src={photos[activeIndex]}
          alt={`${car.make} ${car.model}`}
          className="h-[240px] w-full rounded-[28px] object-cover md:h-[280px]"
        />
        {photos.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {photos.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 w-2.5 rounded-full transition-transform ${
                  index === activeIndex ? 'scale-125 bg-white' : 'bg-white/60 hover:bg-white'
                }`}
                aria-label={`Show photo ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 md:flex-row">
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-semibold text-[#01251b]">
              {car.year} {car.make} {car.model}
            </h3>
            <p className="text-sm text-[#01251b]/70">{car.description || 'No description provided.'}</p>
          </div>

          <div className="grid gap-3 text-sm text-[#01251b] md:grid-cols-2">
            <SpecRow label="Transmission" value={car.transmission} />
            <SpecRow label="Fuel Type" value={car.fuelType} />
            <SpecRow label="Mileage" value={car.mileage ? `${Number(car.mileage).toLocaleString()} km` : 'N/A'} />
            <SpecRow label="Location" value={car.location} />
            <SpecRow label="Category" value={car.carType} />
            <SpecRow label="Tag" value={car.tag} />
          </div>
        </div>

        <div className="flex w-full flex-col items-end gap-4 md:w-56">
          <div className="text-right text-2xl font-semibold text-[#01251b]">
            {formatCurrency(car.dailyRate)}
            <span className="text-sm font-normal text-[#01251b]/70"> /day</span>
          </div>
          <div className="w-full space-y-2 rounded-2xl bg-[#f7faf8] p-4 text-sm text-[#01251b]/80">
            <div className="flex justify-between">
              <span>Weekly</span>
              <span className="font-semibold text-[#01251b]">{formatCurrency(car.weeklyRate)}</span>
            </div>
            <div className="flex justify-between">
              <span>Monthly</span>
              <span className="font-semibold text-[#01251b]">{formatCurrency(car.monthlyRate)}</span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3">
            <label className="text-xs font-semibold text-[#01251b]/70">Status</label>
            <select
              value={car.status}
              onChange={(event) => onStatusChange?.(car, event.target.value)}
              disabled={busy}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-[#01251b] outline-none focus:border-[#0C3B2E]"
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
              <option value="maintenance">Maintenance</option>
            </select>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onEdit?.(car)}
                className="flex-1 rounded-lg border border-[#0C3B2E]/20 px-3 py-2 text-xs font-semibold text-[#0C3B2E] transition-colors hover:bg-[#0C3B2E]/10"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete?.(car)}
                disabled={busy}
                className="flex-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    available: 'bg-[#70AD47] hover:bg-[#5e933b]',
    unavailable: 'bg-[#ed4731] hover:bg-[#c63b29]',
    maintenance: 'bg-[#ed7d31] hover:bg-[#d66e2b]',
  };
  const label =
    status === 'maintenance'
      ? 'IN MAINTENANCE'
      : status === 'available'
      ? 'AVAILABLE'
      : 'UNAVAILABLE';
  return (
    <span
        className={`inline-flex items-center justify-center rounded-full px-4 py-1 text-xs font-semibold text-white transition-colors duration-300 ${(styles[status] ?? 'bg-[#ffc000]')}`}
    >
      {label}
    </span>
  );
}

export default function Fleet() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingCarId, setPendingCarId] = useState(null);
  const { refreshKey, onEditCar, onDeleteCar, notify } = useOutletContext();

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchCars();
        if (isMounted) {
          setCars(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch cars');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  const handleStatusChange = async (car, nextStatus) => {
    if (!nextStatus || nextStatus === car.status) return;
    setPendingCarId(car.id);
    try {
      const updated = await updateCar(car.id, { status: nextStatus });
      setCars((prev) => prev.map((item) => (item.id === car.id ? { ...item, ...updated } : item)));
      notify?.(`Car "${updated.make} ${updated.model}" status updated to ${nextStatus}.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to update car status.';
      notify?.(message, 'error');
    } finally {
      setPendingCarId(null);
    }
  };

  const handleDelete = async (car) => {
    if (!window.confirm(`Delete ${car.make} ${car.model}? This action cannot be undone.`)) return;
    setPendingCarId(car.id);
    try {
      await onDeleteCar?.(car);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to delete car.';
      notify?.(message, 'error');
    } finally {
      setPendingCarId(null);
    }
  };

  const metrics = useMemo(() => {
    const total = cars.length;
    const available = cars.filter((car) => car.status === 'available').length;
    const maintenance = cars.filter((car) => car.status === 'maintenance').length;
    const reserved = cars.filter((car) => car.status === 'unavailable').length;
    return { total, available, maintenance, reserved };
  }, [cars]);

  return (
    <section className="space-y-8">
      <div className="hidden gap-10 lg:flex">
        <MetricPill color="bg-[#FF0000]/20" title="Total Cars" value={`${metrics.total} vehicles`} />
        <MetricPill color="bg-[#09E9AC]/20" title="Available Today" value={`${metrics.available} ready`} />
        <MetricPill color="bg-[#FF9500]/20" title="Reserved / Offline" value={`${metrics.reserved} reserved`} />
        <MetricPill color="bg-[#ED7D31]/20" title="In Maintenance" value={`${metrics.maintenance} in shop`} />
      </div>

      {loading && (
        <div className="flex h-40 items-center justify-center rounded-3xl bg-white shadow-md">
          <span className="text-sm font-semibold text-[#064F3B]">Loading fleet...</span>
        </div>
      )}

      {error && !loading && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-red-600">{error}</div>
      )}

      {!loading && !error && cars.length === 0 && (
        <div className="rounded-3xl border border-dashed border-[#064F3B]/30 bg-white p-10 text-center">
          <h3 className="text-xl font-semibold text-[#064F3B]">No cars in the system yet</h3>
          <p className="mt-2 text-sm text-[#064F3B]/70">
            Use the “Add Car” button to publish your first vehicle. New cars will appear here instantly.
          </p>
        </div>
      )}

      <div className="space-y-6">
        {cars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            busy={pendingCarId === car.id}
            onStatusChange={handleStatusChange}
            onEdit={onEditCar}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}

function MetricPill({ color, title, value }) {
  return (
    <div className={`w-full rounded-full ${color} px-9 py-3`}>
      <h4 className="text-sm font-semibold text-[#064F3B] uppercase tracking-wide">{title}</h4>
      <p className="text-lg font-semibold text-[#064F3B]">{value}</p>
    </div>
  );
}

function SpecRow({ label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-28 text-[#01251b]/70">{label}:</span>
      <span className="capitalize text-[#01251b]">{value || 'N/A'}</span>
    </div>
  );
}
