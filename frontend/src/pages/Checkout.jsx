import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { toast } from "react-toastify";
import { Footer } from "../components/Footer";
import { FaLongArrowAltDown } from "react-icons/fa";
import ConfirmModal from "../modals/ConfirmModal";
import Header from "../components/Header";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
});

const formatCurrency = (value) => {
  const numeric = Number(value);
  if (Number.isNaN(numeric)) {
    return `₦${value ?? "0"}`;
  }
  return CURRENCY_FORMATTER.format(numeric);
};


export default function Checkout() {
  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiration, setExpiration] = useState(""); 
  const [cvv, setCvv] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [country, setCountry] = useState("");
  const [zip, setZip] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [reservation, setReservation] = useState(null);
  const [car, setCar] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [guestReservationToken, setGuestReservationToken] = useState(null);
  const [paymentState, setPaymentState] = useState(null);
  const pollTimeoutRef = useRef(null);
  const reservationId = reservation?.id;
  const MAX_POLL_ATTEMPTS = 12;
  const POLL_INTERVAL_MS = 5000;

  // Refs for focusing invalid fields
  const nameRef = useRef(null);
  const cardRef = useRef(null);
  const expRef = useRef(null);
  const cvvRef = useRef(null);
  const billingRef = useRef(null);
  const countryRef = useRef(null);
  const zipRef = useRef(null);

  // Handlers
  const handleNameChange = (e) => {
    const next = e.target.value;
    const cleaned = next.replace(/[0-9]/g, "");
    setNameOnCard(cleaned);
  };

  const handleCardNumberChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    setCardNumber(digits);
  };

  const handleExpirationChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
    let formatted = digits;
    if (digits.length >= 3) {
      formatted = digits.slice(0, 2) + "/" + digits.slice(2);
    } else if (digits.length >= 1) {
      formatted = digits;
    }
    setExpiration(formatted);
  };

  const handleCvvChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    setCvv(digits);
  };

  const handleBillingChange = (e) => {
    setBillingAddress(e.target.value);
  };

  const handleCountryChange = (e) => {
    const lettersOnly = e.target.value.replace(/[^A-Za-z\s]/g, "");
    setCountry(lettersOnly);
  };

  const handleZipChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    setZip(digits);
  };

  // check if car id is present in url
  const searchParams = new URLSearchParams(window.location.search);
  const carId = searchParams.get('id');
  const baseUrl = import.meta.env.VITE_BACKEND_URL;
  const { user, guestInfo, isAuthenticated, token, logout } = useAuth();
  const navigate = useNavigate();
  const effectiveToken = useMemo(
    () => token || localStorage.getItem("accessToken"),
    [token]
  );
  // retrieve car details

  useEffect(() => {
    const storedReservationRaw = localStorage.getItem("reservation");
    if (!storedReservationRaw) return;

    try {
      let parsedReservation = JSON.parse(storedReservationRaw);
      const reservationSignupToken = parsedReservation?.signupToken || null;
      const storedGuestToken = localStorage.getItem("guestSignupToken");
      const derivedCarId = parsedReservation.carId || carId;

      if (isAuthenticated && effectiveToken) {
        let modified = false;
        if (reservationSignupToken) {
          delete parsedReservation.signupToken;
          modified = true;
        }
        if (storedGuestToken) {
          localStorage.removeItem("guestSignupToken");
          modified = true;
        }
        if (modified) {
          localStorage.setItem("reservation", JSON.stringify(parsedReservation));
        }
        setGuestReservationToken(null);
      } else {
        setGuestReservationToken(reservationSignupToken || storedGuestToken || null);
      }

      setReservation(parsedReservation);

      if (derivedCarId) {
        axios
          .get(`${baseUrl}/api/cars/${derivedCarId}`)
          .then((res) => setCar(res.data))
          .catch((err) => console.error("Failed to fetch car details", err));
      }
    } catch (error) {
      console.error("Failed to parse reservation from storage:", error);
    }
  }, [isAuthenticated, effectiveToken, baseUrl, carId]);

  const stopPaymentPolling = useCallback(() => {
    if (pollTimeoutRef.current) {
      clearTimeout(pollTimeoutRef.current);
      pollTimeoutRef.current = null;
    }
  }, []);

  const pollPaymentStatus = useCallback(
    async (attempt = 0) => {
      if (!reservationId || !effectiveToken) {
        stopPaymentPolling();
        return;
      }

      try {
        const { data } = await axios.get(
          `${baseUrl}/api/reservations/${reservationId}`,
          {
            headers: {
              Authorization: `Bearer ${effectiveToken}`,
            },
          }
        );

        if (data) {
          setReservation(data);
          localStorage.setItem("reservation", JSON.stringify(data));
          if (data.car) {
            setCar(data.car);
          }
        }

        const paymentStatus = (data?.paymentStatus || "").toLowerCase();
        const reservationStatus = (data?.status || "").toLowerCase();
        const succeeded =
          paymentStatus === "paid" ||
          paymentStatus === "succeeded" ||
          reservationStatus === "confirmed";
        const failed =
          paymentStatus === "failed" || paymentStatus === "declined";

        if (succeeded) {
          stopPaymentPolling();
          setPaymentState("succeeded");
          setModalContent({
            title: "Payment Confirmed",
            subtitle: "Your reservation is now confirmed.",
            description:
              "We’ve emailed your confirmation details. You can review your trip in My Reservations.",
            ctaLabel: "Great!",
          });
          setShowModal(true);
          return;
        }

        if (failed) {
          stopPaymentPolling();
          setPaymentState("failed");
          setModalContent({
            title: "Payment Failed",
            subtitle:
              "We couldn’t confirm your payment. No charges were made.",
            description:
              "Please try again with a different card or contact support if the issue persists.",
            ctaLabel: "Try Again",
          });
          setShowModal(true);
          toast.error("Payment failed. Please try another card.");
          return;
        }

        if (attempt + 1 < MAX_POLL_ATTEMPTS) {
          pollTimeoutRef.current = setTimeout(
            () => pollPaymentStatus(attempt + 1),
            POLL_INTERVAL_MS
          );
        } else {
          stopPaymentPolling();
          setPaymentState("pending");
          setModalContent({
            title: "Payment Pending",
            subtitle: "We’re still waiting for confirmation.",
            description:
              "We’ll email you as soon as we have an update. You can safely close this window and check back later.",
            ctaLabel: "Okay",
          });
          setShowModal(true);
		  navigate(`/cars`);
        }
      } catch (error) {
        console.error("Payment status polling error:", error);
        if (attempt + 1 < MAX_POLL_ATTEMPTS) {
          pollTimeoutRef.current = setTimeout(
            () => pollPaymentStatus(attempt + 1),
            POLL_INTERVAL_MS
          );
        } else {
          stopPaymentPolling();
          setPaymentState("error");
          setModalContent({
            title: "Status Unavailable",
            subtitle: "We couldn’t verify the payment status.",
            description:
              "Please check your email for any updates or refresh this page in a few minutes.",
            ctaLabel: "Close",
          });
          setShowModal(true);
        }
      }
    },
    [reservationId, effectiveToken, baseUrl, stopPaymentPolling]
  );

  const startPaymentPolling = useCallback(() => {
    if (!reservationId || !effectiveToken) return;
    setPaymentState("processing");
    stopPaymentPolling();
    pollPaymentStatus(0);
  }, [reservationId, effectiveToken, stopPaymentPolling, pollPaymentStatus]);

  useEffect(() => {
    return () => {
      stopPaymentPolling();
    };
  }, [stopPaymentPolling]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allFilled =
      nameOnCard.trim() &&
      cardNumber.trim() &&
      expiration.trim() &&
      cvv.trim() &&
      billingAddress.trim() &&
      country.trim() &&
      zip.trim();

    const nameValid = nameOnCard.trim().length > 0 && !/[0-9]/.test(nameOnCard);
    const cardValid = /^\d+$/.test(cardNumber);
    const expValid = /^\d{2}\/\d{2}$/.test(expiration);
    const cvvValid = /^\d+$/.test(cvv);
    const billingValid = billingAddress.trim().length > 0;
    const countryValid = /^[A-Za-z\s]+$/.test(country.trim());
    const zipValid = /^\d+$/.test(zip);

    if (allFilled && nameValid && cardValid && expValid && cvvValid && billingValid && countryValid && zipValid) {
      if (!reservationId) {
        toast.error("We could not find your reservation details. Please try again.");
        return;
      }

      if (!effectiveToken) {
        toast.error("Please sign in again to complete your payment.");
        return;
      }

      if (!baseUrl) {
        toast.error("Payment service is unavailable. Please try again later.");
        return;
      }

      try {
        setIsSubmitting(true);
        const payload = {
          cardNumber,
          exp: expiration,
          cvc: cvv,
        };
        const response = await axios.post(
          `${baseUrl}/api/payment/reservations/${reservationId}/pay`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${effectiveToken}`,
            },
          }
        );

        const { message, status } = response.data || {};
        setModalContent({
          title: status === "processing" ? "Payment Processing" : "Payment Update",
          subtitle: message || "We are processing your payment request.",
          description: "We’ll keep this window updated as soon as we hear back from our payment partner.",
          ctaLabel: "Got it",
        });
        setShowModal(true);
        startPaymentPolling();
      } catch (error) {
        if (error.response?.status === 401) {
          toast.info("Your session has expired. Please sign in again to complete payment.");
          logout();
          navigate("/signin", { replace: true });
        } else {
          const apiMessage =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.response?.data?.errors?.[0]?.message ||
            "Payment failed. Please check your card details and try again.";
          toast.error(apiMessage);
        }
        console.error("Payment error:", error);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      const focusAndScroll = (ref) => {
        if (ref?.current) {
          ref.current.focus();
          ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };

      if (!nameOnCard.trim() || !nameValid) {
        focusAndScroll(nameRef);
      } else if (!cardNumber.trim() || !cardValid) {
        focusAndScroll(cardRef);
      } else if (!expiration.trim() || !expValid) {
        focusAndScroll(expRef);
      } else if (!cvv.trim() || !cvvValid) {
        focusAndScroll(cvvRef);
      } else if (!billingAddress.trim() || !billingValid) {
        focusAndScroll(billingRef);
      } else if (!country.trim() || !countryValid) {
        focusAndScroll(countryRef);
      } else if (!zip.trim() || !zipValid) {
        focusAndScroll(zipRef);
      }
      toast.error("Please complete all fields with valid values.");
    }
  };

  const formatReservationDate = (value) => {
    if (!value) return "";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleString(undefined, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!reservation || !car) return <p>Loading...</p>;
  const isGuestReservation = Boolean(guestReservationToken && !isAuthenticated);
  const isProcessingPayment = paymentState === "processing";
  const contact = isAuthenticated ? user : guestInfo || {};

  return (
    <>
      <Header />
      <main className="relative max-w-[90%] mt-28 mx-auto">
        {isGuestReservation && !isAuthenticated ? (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg mt-8">
            This reservation was started as a guest. Complete your signup from
            the email we sent to continue seamlessly, then return here to finish
            payment.
          </div>
        ) : null}
        <div className="my-28 flex items-center ">
          <div className="w-full max-w-7xl bg-white rounded-2xl grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Card info</h2>
              <form className="grid md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                <div className="relative col-span-2">
                  <input
                    type="text"
                    id="nameOnCard"
                    className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                    placeholder="Name on card*"
                    value={nameOnCard}
                    onChange={handleNameChange}
                    ref={nameRef}
                  />
                  <label
                    htmlFor="nameOnCard"
                    className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                      peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                      peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                      peer-focus:text-[#C9A36A] bg-white px-1"
                  >
                    Name on card*
                  </label>
                </div>

                <div className="relative col-span-2">
                  <input
                    type="text"
                    id="cardnumber"
                    className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                    placeholder="Card number*"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    ref={cardRef}
                  />
                  <label
                    htmlFor="cardnumber"
                    className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                      peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                      peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                      peer-focus:text-[#C9A36A] bg-white px-1"
                  >
                    Card number*
                  </label>
                </div>

                <div className="flex gap-4 col-span-2 grid grid-cols-2">
                  <div className="relative col-span-2 lg:col-span-1">
                    <input
                      type="text"
                      id="cardexpiration"
                      className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                      placeholder="Expiration date* MM/YY"
                      inputMode="numeric"
                      maxLength={5}
                      value={expiration}
                      onChange={handleExpirationChange}
                      ref={expRef}
                    />
                    <label
                      htmlFor="cardexpiration"
                      className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                        peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                        peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                        peer-focus:text-[#C9A36A] bg-white px-1"
                    >
                      Expiration date* MM/YY
                    </label>
                  </div>

                  <div className="relative col-span-2 lg:col-span-1">
                    <input
                      type="text"
                      id="cardcvv"
                      className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                      placeholder="CVV*"
                      inputMode="numeric"
                      value={cvv}
                      onChange={handleCvvChange}
                      ref={cvvRef}
                    />
                    <label
                      htmlFor="cardcvv"
                      className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                        peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                        peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                        peer-focus:text-[#C9A36A] bg-white px-1"
                    >
                      CVV*
                    </label>
                  </div>
                </div>

                <div className="relative col-span-2">
                  <input
                    type="text"
                    id="billingaddress"
                    className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                    placeholder="Billing address*"
                    value={billingAddress}
                    onChange={handleBillingChange}
                    ref={billingRef}
                  />
                  <label
                    htmlFor="billingaddress"
                    className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                      peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                      peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                      peer-focus:text-[#C9A36A] bg-white px-1"
                  >
                    Billing address*
                  </label>
                </div>

                <div className="flex gap-4 grid grid-cols-2 col-span-2">
                  <div className="relative col-span-2 lg:col-span-1">
                    <input
                      type="text"
                      id="country"
                      className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                      placeholder="Country*"
                      value={country}
                      onChange={handleCountryChange}
                      ref={countryRef}
                    />
                    <label
                      htmlFor="country"
                      className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                        peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                        peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                        peer-focus:text-[#C9A36A] bg-white px-1"
                    >
                      Country*
                    </label>
                  </div>
                  <div className="relative col-span-2 lg:col-span-1">
                    <input
                      type="text"
                      id="zip"
                      className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
                      placeholder="Zip code*"
                      inputMode="numeric"
                      value={zip}
                      onChange={handleZipChange}
                      ref={zipRef}
                    />
                    <label
                      htmlFor="zip"
                      className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
                        peer-placeholder-shown:-top-1.5 peer-placeholder-shown:text-gray-400 
                        peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
                        peer-focus:text-[#C9A36A] bg-white px-1"
                    >
                      Zip code*
                    </label>
                  </div>
                </div>
				
				<div className="col-span-2 md:hidden">
					<div className="flex flex-col justify-center">
						<h3 className="font-semibold text-center text-gray-800 mb-5">{car.make} {car.model} {car.year}</h3>
						<div className="flex flex-col gap-4">
							<div className="flex-1 w-[100%] overflow-hidden rounded-lg">
								<img
									src={Array.isArray(car.photos) && car.photos.length ? car.photos[0] : "/placeholder-car.jpg"}
									alt={car.model || "Car"}
									className="w-full h-full object-contain"
								/>
							</div>
							<div className="flex flex-col gap-2">
								<div className="flex items-center gap-2">
									<div className="w-3 h-3 bg-black"></div>
									<p>
										{formatReservationDate(reservation.startDate)} {reservation.pickupLocation}
									</p>
								</div>
								<div className="flex justify-center">
										<FaLongArrowAltDown className="h-10 w-10" />
								</div>
								<div className="flex items-center gap-2">
									<div className="w-3 h-3 bg-gray-500"></div>
									<p>
										{formatReservationDate(reservation.endDate)} {reservation.dropoffLocation}
									</p>
								</div>
								
							</div>
						</div> 
						<div>

							<div className="flex items-center gap-5 my-4">
								<div>
									<img src="/logo.png" />
								</div>
								<div>
									<p className="font-medium text-gray-800">
                    {contact?.firstName || "Guest"} {contact?.lastName || ""}
                  </p>
									<p className="text-sm text-gray-500">{contact?.email || "guest@carconnect.com"}</p>
								</div>
							</div>

							<div className="flex justify-between items-center text-gray-700 border-t border-gray-200 border-b py-5">
								Promo code
							</div>

				<div className="flex flex-col font-semibold border-gray-200 border-b py-5">
					<div className="flex justify-end">
						<span>{formatCurrency(reservation.totalCost)}</span>
					</div>
				</div>

				<div className="flex justify-between items-center font-bold py-5">
					<span>Total Charges</span>
					<span>{formatCurrency(reservation.totalCost)}</span>
				</div>
						</div>
					</div>
				</div>

                <p className="font-bold col-span-2 text-sm">
                  By placing this order, I agree to the{" "}
                  <a href="#" className="text-[#C9A36A] underline">
                    Terms & Conditions & Privacy.
                  </a>
                </p>

                <p className="text-gray-500 col-span-2">
                  We will temporarily reserve the funds on your credit with a pre-authorization.
                  Your credit card will only be charged after the reservation gets confirmed by the
                  Sales Team.
                </p>

                <div className="flex items-center justify-between text-sm text-gray-700 pt-3 col-span-2">
                  <div className="flex items-center font-bold gap-2">
                    Safe and Secure SSL Encrypted
                  </div>
                  <div className="flex gap-1">
                    <img src="https://img.icons8.com/color/36/visa.png" alt="visa" />
                    <img src="https://img.icons8.com/color/36/mastercard.png" alt="mastercard" />
                    <img src="https://img.icons8.com/color/36/amex.png" alt="amex" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isProcessingPayment}
                  className={`w-full col-span-2 text-white font-semibold py-3 rounded-lg transition ${
                    isSubmitting || isProcessingPayment
                      ? "bg-[#C9A36A]/70 cursor-not-allowed"
                      : "bg-[#C9A36A] hover:bg-[#C9A36A]/90"
                  }`}
                >
                  {isSubmitting || isProcessingPayment ? "Processing..." : "Place Order"}
                </button>
              </form>
            </div>

            <div className="hidden border border-slate-200 shadow-lg h-max rounded-xl p-5 md:flex flex-col justify-between">
              <h3 className="font-semibold text-gray-800 mb-5">{car.make} {car.model} {car.year}</h3>
              <div className="flex gap-4">
                <div className="w-1/2 overflow-hidden rounded-lg">
                  <img
					src={Array.isArray(car.photos) && car.photos.length ? car.photos[0] : "/placeholder-car.jpg"}
					alt={car.model || "Car"}
					className="w-full h-full object-contain"
					/>

                </div>
                <div className="w-1/2 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-black"></div>
                    <p>{formatReservationDate(reservation.startDate)} {reservation.pickupLocation}</p>
                  </div>
                  <div className="flex justify-center">
                    <FaLongArrowAltDown className="h-10 w-10" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-500"></div>
                    <p>{formatReservationDate(reservation.endDate)} {reservation.dropoffLocation}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5 my-4">
                <div>
                  <img src="/logo.png" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {contact?.firstName || "Guest"} {contact?.lastName || ""}
                  </p>
                  <p className="text-sm text-gray-500">{contact?.email || "guest@carconnect.com"}</p>
                </div>
              </div>

			  <div className="flex justify-between items-center font-bold py-5">
				<span>Daily Rate</span>
				<span>{formatCurrency(reservation.totalCost)}</span>
			  </div>

			  <div className="flex justify-between items-center font-bold py-5">
				<span>Total Charges</span>
				<span>{formatCurrency(reservation.totalCost)}</span>
			  </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ConfirmModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setModalContent(null);
        }}
        title={modalContent?.title}
        subtitle={modalContent?.subtitle}
        description={modalContent?.description}
        ctaLabel={modalContent?.ctaLabel}
      />
    </>
  );
}
