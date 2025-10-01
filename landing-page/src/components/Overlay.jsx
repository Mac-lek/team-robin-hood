import { useEffect, useRef, useState } from "react";
import { FaCalendar, FaSearch } from "react-icons/fa";

function toDisplay(v) {
  if (!v) return "";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "";
  const fmt = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
  });
  return fmt.format(d);
}

function DateTimeField({ label, placeholder = "Sep 25, 12:00pm", value, onChange, min, max }) {
  const hiddenRef = useRef(null);
  const openPicker = () => {
    const el = hiddenRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") el.showPicker();
    else el.click();
  };
  return (
    <div className="flex flex-col gap-5">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="relative">
        <input
          type="text"
          readOnly
          onClick={openPicker}
          value={value ? toDisplay(value) : ""}
          placeholder={placeholder}
          className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A] cursor-pointer"
        />
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <FaCalendar />
        </span>
        <input
          ref={hiddenRef}
          type="date"
          value={value}
          min={min}
          max={max}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only absolute opacity-0 pointer-events-none"
          tabIndex={-1}
        />
      </div>
    </div>
  );
}

export function Overlay() {
  const [isFixed, setIsFixed] = useState(false);
  const formRef = useRef(null);
  const [formHeight, setFormHeight] = useState(0);
  const [pickupAt, setPickupAt] = useState("");
  const [dropoffAt, setDropoffAt] = useState("");
  const TOP_OFFSET_PX = 50;

  useEffect(() => {
    if (!formRef.current) return;
    const measure = () => setFormHeight(formRef.current?.offsetHeight || 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(formRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const wrapper = document.getElementById("hero-wrap");
    if (!wrapper) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsFixed(!entry.isIntersecting),
      { root: null, threshold: 0, rootMargin: `-${TOP_OFFSET_PX}px 0px 0px 0px` }
    );
    io.observe(wrapper);
    return () => io.disconnect();
  }, []);

  const containerClass = isFixed
    ? "fixed left-0 right-0 z-40"
    : "absolute left-0 right-0 bottom-0 translate-y-1/2 z-30";
  const topOffsetStyle = isFixed ? { top: `${TOP_OFFSET_PX}px` } : undefined;

  return (
    <div className={`hidden md:block ${isFixed ? "relative" : "relative h-0"}`}>
      {isFixed && <div style={{ height: formHeight }} aria-hidden />}
      <div className={`${containerClass} px-4 md:px-6`} style={topOffsetStyle}>
        <form
          ref={formRef}
          className="mx-auto max-w-7xl rounded-2xl bg-white/95 backdrop-blur px-4 py-4 md:px-6 md:py-5 shadow-xl ring-1 ring-black/5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-5 gap-3">
            <div className="flex flex-col gap-5">
              <label className="text-sm font-semibold text-gray-700">Pick Up Address</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Airport, city or address"
                  className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
                />
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <FaSearch />
                </span>
              </div>
            </div>

            <DateTimeField
              label="Pick Up Date"
              value={pickupAt}
              onChange={(v) => {
				console.log(v)
                setPickupAt(v);
                if (dropoffAt && v && new Date(dropoffAt) < new Date(v)) setDropoffAt(v);
              }}
            />

            <div className="flex flex-col gap-5">
              <label className="text-sm font-semibold text-gray-700">Drop Off Address</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Airport, city or address"
                  className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
                />
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <FaSearch />
                </span>
              </div>
            </div>

            <DateTimeField
              label="Drop Off Date"
              value={dropoffAt}
              onChange={setDropoffAt}
              min={pickupAt || undefined}
            />

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full whitespace-nowrap rounded-lg bg-[#C9A36A] px-6 py-2 font-bold text-white transition-colors hover:bg-[#b99757]"
              >
                Show Cars
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
