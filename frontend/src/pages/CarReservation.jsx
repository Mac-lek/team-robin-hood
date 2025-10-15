import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HeroSection from "../CarReservation/HeroSection";
import InputField from "../CarReservation/InputField";
import { Footer } from "../components/Footer";
import Header from "../components/Header";
import { fetchCarById } from "../services/cars";

export default function CarReservation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { car: initialCar, carId, filters, formData: initialFormData } = location.state || {};

  const [car, setCar] = useState(initialCar || null);
  const [loading, setLoading] = useState(!initialCar && !!carId);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadCar = async () => {
      if (!carId || initialCar) return;
      try {
        setLoading(true);
        const carData = await fetchCarById(carId);
        if (active) {
          setCar(carData);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load vehicle details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadCar();
    return () => {
      active = false;
    };
  }, [carId, initialCar]);

  const handleBackToBrowse = () => {
    navigate("/cars");
  };

  const proceedToCheckout = (mode, formData) => {
    if (!car) return;
    navigate('/checkout', {
      state: {
        car,
        filters,
        mode,
        formData,
      },
    });
  };

  const handleAccountProceed = (formData) => proceedToCheckout('account', formData);

  const handleGuestProceed = (formData) => {
    if (!car) return;
    navigate('/disclaimer', {
      state: {
        car,
        filters,
        formData,
      },
    });
  };

  const handleCancel = () => {
    navigate('/cars');
  };

  return (
    <>
      <Header />
      <HeroSection />

      <section className="mx-auto w-full max-w-[90%] py-10">
        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        ) : null}

        <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
          <button
            type="button"
            onClick={handleBackToBrowse}
            className="w-max rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100"
          >
            ← Back to car listings
          </button>
          {loading ? (
            <p className="text-sm text-[#064F3B]/70">Loading car details…</p>
          ) : car ? (
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[#064F3B]">
                  {car.year} {car.make} {car.model}
                </h2>
                <p className="text-sm text-[#064F3B]/70">{car.location}</p>
                <p className="text-sm text-[#064F3B]/60 capitalize">Category: {car.tag}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-semibold text-[#064F3B]">
                  {new Intl.NumberFormat(undefined, {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(Number(car.dailyRate || 0))}
                  <span className="ml-1 text-sm font-normal text-[#064F3B]/70">per day</span>
                </p>
                {filters?.pickupAt ? (
                  <p className="text-xs text-[#064F3B]/70">
                    Requested:{" "}
                    {new Date(filters.pickupAt).toLocaleDateString()} –{" "}
                    {filters.dropoffAt
                      ? new Date(filters.dropoffAt).toLocaleDateString()
                      : "unspecified"}
                  </p>
                ) : null}
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#064F3B]/70">Select a car from the listings to begin reservation.</p>
          )}
        </div>

        <InputField
          selectedCar={car}
          reservationWindow={filters}
          initialFormData={initialFormData}
          onRequestAuth={(formData) => navigate('/signin', {
            state: {
              from: '/rent',
              car,
              carId: car?.id,
              filters,
              formData,
            },
          })}
          onAccountProceed={handleAccountProceed}
          onGuestProceed={handleGuestProceed}
          onCancel={handleCancel}
        />
      </section>

      <Footer />
    </>
  );
}
