export default function CarTile({ car, currency = 'USD', availability, onSelect }) {
  if (!car) return null;

  const {
    id,
    make,
    model,
    year,
    photos,
    dailyRate,
    location,
    tag,
    status,
  } = car;

  const price = typeof dailyRate === 'number' || (typeof dailyRate === 'string' && dailyRate.trim() !== '')
    ? new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(Number(dailyRate))
    : 'N/A';

  const imageSrc = photos && photos.length ? photos[0] : '/cars/1.png';
  const isUnavailable = status && status !== 'available';

  return (
    <article className="flex h-full max-w-[500px] flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#f6f8f7]">
        <img
          src={imageSrc}
          loading="lazy"
          alt={`${year || ''} ${make || ''} ${model || ''}`.trim()}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 pt-4">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-[#3A3A3A]">
              {year} {make} {model}
            </h3>
            <p className="text-xs uppercase tracking-wide text-[#3A3A3A]/60">{tag}</p>
          </div>
          <div className="text-right text-[#3A3A3A]">
            <p className="text-sm font-semibold">{price}</p>
            <p className="text-[11px] uppercase text-[#3A3A3A]/60">per day</p>
          </div>
        </header>

        <div className="text-xs text-[#3A3A3A]/70">
          <p>{location || 'Location on request'}</p>
          {availability ? (
            <p className="text-[11px] text-[#4F6DBA]">
              Available {new Date(availability.startDate).toLocaleDateString()} –{' '}
              {new Date(availability.endDate).toLocaleDateString()}
            </p>
          ) : null}
        </div>

        <div className="mt-auto flex justify-between items-center">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
              isUnavailable ? 'bg-red-100 text-red-700' : 'bg-[#C9A36A]/15 text-[#C9A36A]'
            }`}
          >
            {status ? status.toUpperCase() : 'AVAILABLE'}
          </span>
          <button
            type="button"
            onClick={() => onSelect?.(car)}
            disabled={isUnavailable}
            className="rounded-lg bg-[#C9A36A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#b99757] disabled:cursor-not-allowed disabled:bg-gray-300"
            data-car-id={id}
          >
            Pick me
          </button>
        </div>
      </div>
    </article>
  );
}
