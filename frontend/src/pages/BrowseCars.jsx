import { Footer } from "../components/Footer";
import HeroSection from "../CarReservation/HeroSection";
import CarTile from "../components/BrowseCars/CarTile";
import { useState, useEffect, useMemo } from "react";
import { BookingForm } from "../components/BrowseCars/CarFilter";
import Header from "../components/Header";
import axios from 'axios';
import AutoChoiceModal from "../modals/AutoChoiceModal";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";


const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

export default function BrowseCars() {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const searchParams = new URLSearchParams(window.location.search);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 8;
  
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentCar, setCurrentCar] = useState(null);
  const [modalMode, setModalMode] = useState("guest");
  const { isAuthenticated } = useAuth();

	// Handle car selection
	const handleCarSelect = (car) => {
		if (!isFormValid()) {
			toast.error('Please complete the form first');
			return;
		}
	setCurrentCar(car.id);
	setModalMode(isAuthenticated ? "authenticated" : "guest");
	setShowAuthModal(true);
	};

	// Handle modal close
const handleModalClose = () => {
	setShowAuthModal(false);
	setCurrentCar(null);
	setModalMode("guest");
	};

  // Tabs for car categories
  const tabs = [
    { id: 'all', label: 'All Cars' },
    { id: 'economy', label: 'Economy' },
    { id: 'family', label: 'Family' },
    { id: 'business', label: 'Business' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'lifestyle', label: 'Lifestyle' },
  ];
  const [activeTab, setActiveTab] = useState('all');

  const today = new Date();

  const formatDate = (date) => date.toISOString().split("T")[0];

  // Form state
  const defaultPickupAddress = searchParams.get('pickupLocation') || 'Lagos';
  const defaultDropoffAddress = searchParams.get('dropoffLocation') || 'Lagos';
  const defaultPickupAt = searchParams.get('pickupDate') || formatDate(today);
  const defaultDropoffAt = searchParams.get('dropoffDate') || formatDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
  const [pickupAddress, setPickupAddress] = useState(defaultPickupAddress);
  const [dropoffAddress, setDropoffAddress] = useState(defaultDropoffAddress);
  const [pickupAt, setPickupAt] = useState(defaultPickupAt);
  const [dropoffAt, setDropoffAt] = useState(defaultDropoffAt);
  
  // Pagination state
  const [filters, setFilters] = useState({
    page: 1,
    limit: 8
  });

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const placeholderVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  // Fetch cars based on filters
  const fetchCars = async () => {
  try {
    setLoading(true);
    setError(null);
    
    // Map frontend field names to backend field names
    const params = new URLSearchParams({
      startDate: pickupAt,
      endDate: dropoffAt,
      pickupLocation: pickupAddress,
      page: filters.page,
      limit: filters.limit
    });

    const response = await axios.get(`${API_BASE_URL}/api/reservations/cars/available?${params}`);
    
    if (response.data) {
      setCars(response.data.cars || []);
      setTotalPages(response.data.totalPages || 1);
    }
  } catch (err) {
    console.error('Error fetching cars:', err);
    setError('Failed to load cars. Please try again later.');
    setCars([]);
  } finally {
    setLoading(false);
  }
};

  // Initial fetch on component mount
  useEffect(() => {
    fetchCars();
  }, [filters]);

  // Handle filter form submission
  const handleApplyFilters = (formData) => {
    // Update the form state with new filter values
    if (formData.pickupAddress !== undefined) setPickupAddress(formData.pickupAddress);
    if (formData.dropoffAddress !== undefined) setDropoffAddress(formData.dropoffAddress);
    if (formData.pickupAt !== undefined) setPickupAt(formData.pickupAt);
    if (formData.dropoffAt !== undefined) setDropoffAt(formData.dropoffAt);
    
    // Reset to first page when filters change
    setFilters(prev => ({
      ...prev,
      page: 1
    }));
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setFilters(prev => ({
        ...prev,
        page: newPage
      }));
    }
  };

  // Format price with currency
  const formatPrice = (amount) => {
    const numeric = Number(amount);
    if (Number.isNaN(numeric)) {
      return `₦${amount}`;
    }
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 2
    }).format(numeric);
  };

  //validate if all necessary fields are filled
  const isFormValid = () => {
    if(pickupAddress && dropoffAddress && pickupAt && dropoffAt) {
		localStorage.setItem('reservation', JSON.stringify({pickupAddress, dropoffAddress, pickupAt, dropoffAt}));
		return true;
	};
	return false;
  };

  const filteredCars = useMemo(
    () =>
      cars.filter(
        (car) => activeTab === "all" || car.tag?.toLowerCase() === activeTab.toLowerCase()
      ),
    [cars, activeTab]
  );

  return (
    <>
      <Header />
      <HeroSection />

      <section className="max-w-[90%] mx-auto w-full flex flex-col py-12 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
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
        />
        </motion.div>

        <motion.div
          className="flex items-center font-bold justify-between gap-2 overflow-x-auto px-3 md:px-0"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-5 px-6 md:px-8 rounded-lg whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-white bg-[#C9A36A]"
                    : "text-[#3A3A3A] bg-transparent hover:bg-neutral-100"
                }`}
              >
                {tab.label.toUpperCase()}
              </button>
            );
          })}
        </motion.div>

        {loading ? (
          <motion.div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-8"
            variants={listVariants}
            initial="hidden"
            animate="visible"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <motion.div
                key={index}
                variants={placeholderVariants}
                className="h-[320px] animate-pulse rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div className="mb-4 h-40 rounded-xl bg-slate-200" />
                <div className="mb-2 h-4 w-3/4 rounded bg-slate-200" />
                <div className="mb-6 h-4 w-1/2 rounded bg-slate-200" />
                <div className="h-10 rounded bg-slate-200" />
              </motion.div>
            ))}
          </motion.div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-dashed border-[#064F3B]/30 bg-white p-10 text-center text-sm text-[#064F3B]/70">
            No cars available matching your criteria.
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-8"
            variants={listVariants}
            initial="hidden"
            animate="visible"
            key={`${activeTab}-${filters.page}`}
          >
            {filteredCars.map((car) => (
              <CarTile
                key={car.id}
                title={`${car.make} ${car.model} ${car.year}`}
                price={`${formatPrice(parseFloat(car.dailyRate))}/day`}
                imageSrc={
                  Array.isArray(car.photos) && car.photos.length ? car.photos[0] : "/placeholder-car.jpg"
                }
                tag={car.tag ? car.tag.toUpperCase() : undefined}
                status={car.status ? car.status.toUpperCase() : undefined}
                fit="cover"
                onSelect={() => handleCarSelect(car)}
              />
            ))}
          </motion.div>
        )}

        {filteredCars.length > 0 && (
          <div className="flex justify-center mt-10 gap-2">
            <button
              onClick={() => handlePageChange(filters.page - 1)}
              disabled={filters.page === 1}
              className="px-4 py-2 rounded-md border border-gray-300 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2">
              Page {filters.page} of {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(filters.page + 1)}
              disabled={filters.page >= totalPages}
              className="px-4 py-2 rounded-md border border-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </section>

      <Footer />

      <AnimatePresence>
        {showAuthModal && (
          <AutoChoiceModal
            isOpen={showAuthModal}
            onClose={handleModalClose}
            mode={modalMode}
            onSignIn={() => {
              handleModalClose();
              navigate(`/signin?id=${currentCar}`);
            }}
            onContinueAsGuest={() => {
              handleModalClose();
              navigate(`/disclaimer?id=${currentCar}`);
            }}
            onUseAccount={() => {
              handleModalClose();
              navigate(`/reserve?id=${currentCar}`);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
