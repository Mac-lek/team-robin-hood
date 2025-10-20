import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCars } from '../contexts/CarContext';

const statusBadgeStyles = {
  available: 'bg-[#09E9AC]/20 text-[#064F3B]',
  unavailable: 'bg-[#FF9500]/20 text-[#8C4D07]',
  maintenance: 'bg-[#ED7D31]/20 text-[#7A3614]',
};

const formatCurrency = (value) => {
  if (value === null || value === undefined) return '—';
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return value;
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(numeric);
};

const Fleet = () => {
  const {
    cars,
    isLoading,
    error,
    openCreateModal,
    openEditModal,
    deleteCar,
  } = useCars();

  const handleDelete = async (car) => {
    const confirmation = window.confirm(
      `Are you sure you want to remove ${car.make} ${car.model}?`
    );
    if (!confirmation) return;

    try {
      await deleteCar(car.id);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to delete car.';
      alert(message);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="space-y-6">
      <motion.div
        className="flex flex-wrap items-center justify-between gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div>
          <h1 className="text-2xl font-bold text-[#0C3B2E]">Fleet</h1>
          <p className="text-sm text-[#0C3B2E]/70">
            Manage vehicles available to renters.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#0C3B2E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0C3B2E]/90"
        >
          Add Vehicle
        </button>
      </motion.div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-3xl border border-[#0C3B2E]/10 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 h-40 rounded-2xl bg-[#0C3B2E]/10" />
              <div className="mb-2 h-4 w-2/3 rounded bg-[#0C3B2E]/10" />
              <div className="mb-6 h-4 w-1/2 rounded bg-[#0C3B2E]/10" />
              <div className="flex items-center justify-between gap-3">
                <div className="h-8 w-24 rounded-full bg-[#0C3B2E]/10" />
                <div className="h-8 w-16 rounded bg-[#0C3B2E]/10" />
              </div>
            </div>
          ))}
        </div>
      ) : cars.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#0C3B2E]/20 bg-white px-6 py-16 text-center">
          <p className="text-lg font-semibold text-[#0C3B2E]">
            No vehicles yet
          </p>
          <p className="mt-2 text-sm text-[#0C3B2E]/70">
            Start by adding a car to your inventory.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#09E9AC] px-5 py-2 text-sm font-semibold text-[#064F3B] transition hover:bg-[#08d59c]"
          >
            Add your first car
          </button>
        </div>
      ) : (
        <motion.div
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {cars.map((car) => {
            const statusStyle = statusBadgeStyles[car.status] || 'bg-[#0C3B2E]/10 text-[#0C3B2E]';
            const dailyRate = formatCurrency(car.dailyRate);
            const imageSrc = Array.isArray(car.photos) && car.photos.length ? car.photos[0] : '/Car1.png';

            return (
              <motion.article
                key={car.id}
                variants={cardVariants}
                whileHover={{ y: -6, boxShadow: "0 18px 35px -18px rgba(12,59,46,0.4)" }}
                className="flex flex-col rounded-3xl border border-[#0C3B2E]/10 bg-white shadow-sm"
              >
                <div className="relative h-40 w-full overflow-hidden rounded-3xl rounded-b-none bg-[#0C3B2E]/5">
                  <img
                    src={imageSrc}
                    alt={`${car.make} ${car.model}`}
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.src = '/Car1.png';
                    }}
                  />
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}
                  >
                    {car.status ? car.status.toUpperCase() : 'AVAILABLE'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-4 px-5 py-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0C3B2E]">
                      {car.make} {car.model} {car.year ? `• ${car.year}` : ''}
                    </h3>
                    <p className="text-sm text-[#0C3B2E]/70">
                      {car.location || 'Location not specified'}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#0C3B2E]/80">
                    <div>
                      <dt className="font-semibold text-[#0C3B2E]">Type</dt>
                      <dd className="capitalize">{car.carType || '—'}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#0C3B2E]">Color</dt>
                      <dd className="capitalize">{car.color || '—'}</dd>
                    </div>
                    <div>
                     <dt className="font-semibold text-[#0C3B2E]">Daily rate</dt>
                     <dd>{dailyRate}</dd>
                   </div>
                   <div>
                     <dt className="font-semibold text-[#0C3B2E]">Tag</dt>
                      <dd className="capitalize">{car.tag || 'economy'}</dd>
                   </div>
                 </dl>

                  <div className="mt-auto flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openEditModal(car)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#0C3B2E]/20 px-4 py-2 text-sm font-semibold text-[#0C3B2E] transition hover:border-[#0C3B2E] hover:bg-[#0C3B2E]/5"
                    >
                      <FiEdit2 className="text-base" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(car)}
                      className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-50"
                    >
                      <FiTrash2 className="text-base" />
                      Delete
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      )}
    </section>
  );
};

export default Fleet;
