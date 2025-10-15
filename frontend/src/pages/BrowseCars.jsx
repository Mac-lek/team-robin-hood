import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import HeroSection from "../CarReservation/HeroSection";
import CarTile from "../components/BrowseCars/CarTile";
import { BookingForm } from "../components/BrowseCars/CarFilter";
import { fetchAllCars, fetchAvailableCars } from "../services/cars";

const DEFAULT_TABS = ["Economy", "Family", "Business", "Luxury", "Lifestyle"];

const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const normalizeCategory = (value) => {
  if (!value) return "Other";
  const lower = String(value).toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
};

export default function BrowseCars() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const defaultPickupAddress = searchParams.get('pickup') || 'Ikeja, Lagos';
  const defaultDropoffAddress = searchParams.get('dropoff') || 'Ikeja, Lagos';
  const todayISO = formatDate(new Date());
  const tomorrowISO = formatDate(addDays(new Date(), 1));
  const defaultPickupAt = searchParams.get('pickupAt') || todayISO;
  const defaultDropoffAt = searchParams.get('dropoffAt') || tomorrowISO;

  const [pickupAddress, setPickupAddress] = useState(defaultPickupAddress);
  const [dropoffAddress, setDropoffAddress] = useState(defaultDropoffAddress);
  const [pickupAt, setPickupAt] = useState(defaultPickupAt);
  const [dropoffAt, setDropoffAt] = useState(defaultDropoffAt);

  const [filteredCars, setFilteredCars] = useState(null);
  const [filterMessage, setFilterMessage] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);

  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const allCars = await fetchAllCars();
        if (active) {
          setCars(Array.isArray(allCars) ? allCars : []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load cars.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const carsById = useMemo(() => {
    const map = new Map();
    cars.forEach((car) => {
      if (car?.id != null) {
        map.set(car.id, car);
      }
    });
    return map;
  }, [cars]);

  const sourceCars = useMemo(() => {
    if (!filteredCars) return cars;
    return filteredCars.map((car) => {
      if (!car || car.id == null) return car;
      const base = carsById.get(car.id);
      return base ? { ...base, ...car } : car;
    });
  }, [filteredCars, cars, carsById]);

  const tabs = useMemo(() => {
    const extras = Array.from(
      new Set(
        sourceCars
          .map((car) => normalizeCategory(car?.tag || car?.carType))
          .filter(Boolean)
      )
    )
      .filter((tag) => !DEFAULT_TABS.map(normalizeCategory).includes(tag))
      .sort();

    const orderedDefaults = DEFAULT_TABS.map(normalizeCategory);
    return ["All", ...orderedDefaults, ...extras];
  }, [sourceCars]);

  useEffect(() => {
    if (!tabs.includes(activeTab)) {
      setActiveTab(tabs[0]);
    }
  }, [tabs, activeTab]);

  const carsForDisplay = useMemo(() => {
    const normalizedActive = activeTab;
    return sourceCars.filter((car) => {
      const tag = normalizeCategory(car?.tag || car?.carType);
      return normalizedActive === "All" || tag === normalizedActive;
    });
  }, [sourceCars, activeTab]);

  const runAvailability = useCallback(async (filters) => {
    setFilterMessage("");
    setIsFiltering(true);
    try {
      const result = await fetchAvailableCars(filters);
      const available = Array.isArray(result?.cars) ? result.cars : [];
      setFilteredCars(available);
      setPickupAddress(filters.pickupAddress ?? defaultPickupAddress);
      setDropoffAddress(filters.dropoffAddress ?? defaultDropoffAddress);
      setPickupAt(filters.pickupAt ?? defaultPickupAt);
      setDropoffAt(filters.dropoffAt ?? defaultDropoffAt);
      setSearchParams({
        pickup: filters.pickupAddress || defaultPickupAddress,
        dropoff: filters.dropoffAddress || defaultDropoffAddress,
        pickupAt: filters.pickupAt || defaultPickupAt,
        dropoffAt: filters.dropoffAt || defaultDropoffAt,
      });
      setActiveTab("All");
      if (available.length === 0) {
        setFilterMessage("No cars match the selected dates. Try adjusting your search.");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to apply filters.";
      if (message.toLowerCase().includes('dropofflocation')) {
        setFilterMessage('Drop-off location is handled automatically; specify only pick-up.');
      } else {
        setFilterMessage(message);
      }
    } finally {
      setIsFiltering(false);
    }
  }, [defaultPickupAddress, defaultDropoffAddress, defaultPickupAt, defaultDropoffAt, setSearchParams]);

  const isBusy = loading || isFiltering;

  useEffect(() => {
    runAvailability({
      pickupAddress: defaultPickupAddress,
      dropoffAddress: defaultDropoffAddress,
      pickupAt: defaultPickupAt,
      dropoffAt: defaultDropoffAt,
    });
  }, [runAvailability, defaultPickupAddress, defaultDropoffAddress, defaultPickupAt, defaultDropoffAt]);

  const activeFilters = useMemo(
    () => ({ pickupAddress, dropoffAddress, pickupAt, dropoffAt }),
    [pickupAddress, dropoffAddress, pickupAt, dropoffAt]
  );

  const handleApplyFilters = async (filters) => {
    await runAvailability(filters);
  };

  const handleResetFilters = () => {
    runAvailability({
      pickupAddress: defaultPickupAddress,
      dropoffAddress: defaultDropoffAddress,
      pickupAt: defaultPickupAt,
      dropoffAt: defaultDropoffAt,
    });
  };

  const handleSelectCar = (car) => {
    if (!car) return;
    navigate("/rent", {
      state: {
        carId: car.id,
        car,
        filters: activeFilters,
      },
    });
  };

  return (
    <>
      <Header />
      <HeroSection />

      <section className="mx-auto flex w-full max-w-[90%] flex-col gap-10 py-12">
        <BookingForm
          pickupAddress={pickupAddress}
          setPickupAddress={setPickupAddress}
          dropoffAddress={dropoffAddress}
          setDropoffAddress={setDropoffAddress}
          pickupAt={pickupAt}
          setPickupAt={setPickupAt}
          dropoffAt={dropoffAt}
          setDropoffAt={setDropoffAt}
          onApply={handleApplyFilters}
          onReset={handleResetFilters}
        />

        <div className="flex items-center justify-between gap-2 overflow-x-auto px-3 font-bold md:px-0">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap rounded-lg py-4 px-6 transition-colors md:px-8 ${
                  isActive
                    ? "bg-[#C9A36A] text-white"
                    : "bg-transparent text-[#3A3A3A] hover:bg-neutral-100"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            );
          })}
        </div>

        {error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        ) : null}

        {filterMessage && !isBusy ? (
          <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-3 text-sm text-yellow-800">
            {filterMessage}
          </div>
        ) : null}

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
          {isBusy ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-[320px] animate-pulse rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div className="mb-4 h-40 rounded-xl bg-slate-200" />
                <div className="mb-2 h-4 w-3/4 rounded bg-slate-200" />
                <div className="mb-6 h-4 w-1/2 rounded bg-slate-200" />
                <div className="h-10 rounded bg-slate-200" />
              </div>
            ))
          ) : carsForDisplay.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-[#064F3B]/30 bg-white p-10 text-center text-sm text-[#064F3B]/70">
              No cars available in this category.
            </div>
          ) : (
            carsForDisplay.map((car) => (
              <CarTile
                key={car.id}
                car={car}
                availability={
                  pickupAt && dropoffAt
                    ? { startDate: pickupAt, endDate: dropoffAt }
                    : null
                }
                onSelect={handleSelectCar}
              />
            ))
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
