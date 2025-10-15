import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import ConfirmModal from "../modals/ConfirmModal";
import { FaLongArrowAltDown } from "react-icons/fa";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { car, filters, mode, formData } = location.state || {};

  useEffect(() => {
    if (!car) {
      navigate('/cars');
    }
  }, [car, navigate]);

  const rentalSummary = useMemo(() => {
    if (!car) return null;
    const start = filters?.pickupAt ? new Date(filters.pickupAt) : null;
    const end = filters?.dropoffAt ? new Date(filters.dropoffAt) : null;
    const dailyRate = Number(car.dailyRate || 0);
    let days = 1;
    if (start && end && end > start) {
      const diffMs = end.getTime() - start.getTime();
      days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    }
    const subtotal = dailyRate * days;
    const deposit = Math.max(0, subtotal * 0.2);
    return {
      start,
      end,
      days,
      subtotal,
      deposit,
      total: subtotal + deposit,
    };
  }, [car, filters]);

  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiration, setExpiration] = useState(""); 
  const [cvv, setCvv] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [country, setCountry] = useState("");
  const [zip, setZip] = useState("");
  const [showModal, setShowModal] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!car) {
      navigate('/cars');
      return;
    }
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
      console.log("Completed");
      setShowModal(true);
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
      console.error("Please complete all fields with valid values");
    }
  };

  return (
    <>
      <Header />
      <main className="relative max-w-[90%] mx-auto">
        <div className="my-28 flex items-center">
          <div className="w-full max-w-7xl bg-white rounded-2xl grid gap-6 md:grid-cols-[1.2fr_1.8fr]">
            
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
					{car ? (
              <aside className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="hidden md:flex items-center gap-3">
                  <div className="h-16 w-16 overflow-hidden rounded-xl bg-[#f5f8f7]">
                    <img
                      src={(car.photos && car.photos[0]) || '/cars/1.png'}
                      alt={`${car.make} ${car.model}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-[#064F3B]">
                      {car.make} {car.model}
                    </h2>
                    <p className="text-sm text-[#064F3B]/70">{car.year} • {car.carType}</p>
                  </div>
                </div>

                <div className="md:hidden">
                  <div className="flex flex-col justify-center">
                    <h3 className="mb-5 text-center text-lg font-semibold text-gray-800">
                      {car.make} {car.model} {car.year}
                    </h3>
                    <div className="flex flex-col gap-4">
                      <div className="flex-1 w-full overflow-hidden rounded-lg">
                        <img
                          src={(car.photos && car.photos[0]) || '/cars/1.png'}
                          alt={`${car.make} ${car.model}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col gap-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-black" />
                          <p>
                            {rentalSummary?.start
                              ? rentalSummary.start.toLocaleString()
                              : 'Pickup date to be confirmed'}
                            <br />
                            {car.location || 'Pickup location confirmed after booking'}
                          </p>
                        </div>
                        <div className="flex justify-center">
                          <FaLongArrowAltDown className="h-10 w-10 text-[#C9A36A]" />
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-gray-500" />
                          <p>
                            {rentalSummary?.end
                              ? rentalSummary.end.toLocaleString()
                              : 'Return date to be confirmed'}
                            <br />
                            {filters?.dropoffAddress || car.location || 'Drop-off to be confirmed'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden md:block">
                  <div className="space-y-3 rounded-2xl bg-[#f9fbfa] p-4 text-sm text-[#064F3B]/80">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-black" />
                      <div>
                        <p className="font-semibold">Pickup</p>
                        <p>
                          {rentalSummary?.start
                            ? rentalSummary.start.toLocaleString()
                            : 'Pickup date to be confirmed'}
                        </p>
                        <p>{car.location || 'Pickup location confirmed after booking.'}</p>
                      </div>
                    </div>
                    <div className="flex justify-center text-[#C9A36A]">
                      <FaLongArrowAltDown className="h-8 w-8" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-gray-500" />
                      <div>
                        <p className="font-semibold">Return</p>
                        <p>
                          {rentalSummary?.end
                            ? rentalSummary.end.toLocaleString()
                            : 'Return date to be confirmed'}
                        </p>
                        <p>{filters?.dropoffAddress || car.location || 'Drop-off to be confirmed.'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 p-4 text-sm text-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-[#f6f6f6]">
                      <img src="/logo.png" alt="Brand" className="h-full w-full object-cover" />
                    </div>
					{formData ? (
						<div>
							<p className="font-semibold text-gray-800">{formData.fullName}</p>
							<p className="text-xs text-gray-500">{formData.phoneNumber} • {formData.email}</p>
							{formData.drivingLicenseNumber ? <p>License: {formData.drivingLicenseNumber}</p> : null}
						</div>
					) : null}
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200">
                  <button className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold text-gray-700">
                    Promo code
                    <span className="text-xs font-normal text-[#C9A36A]">Add</span>
                  </button>
                  <div className="space-y-3 border-t border-gray-200 px-5 py-4 text-sm font-semibold text-gray-700">
                    <div className="flex justify-between">
                      <span>
                        {new Intl.NumberFormat(undefined, {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(Number(car.dailyRate || 0))}
                        {rentalSummary?.days ? ` × ${rentalSummary.days}d` : ''}
                      </span>
                      <span>
                        {new Intl.NumberFormat(undefined, {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(rentalSummary?.subtotal || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-normal text-gray-500">
                      <span>Taxes & fees</span>
                      <span>
                        {new Intl.NumberFormat(undefined, {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(150)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 px-5 py-4 text-sm font-bold text-gray-800">
                    <span>Total charges</span>
                    <span>
                      {new Intl.NumberFormat(undefined, {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0,
                      }).format((rentalSummary?.total || 0))}
                    </span>
                  </div>
                </div>
              </aside>
            ) : (
              <aside className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-[#064F3B]/70">
                Please choose a vehicle before continuing to checkout.
              </aside>
            )}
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
                  className="w-full col-span-2 bg-[#C9A36A] hover:bg-[#C9A36A]/90 text-white font-semibold py-3 rounded-lg transition"
                >
                  Place Order
                </button>
              </form>
            </div>

			{car ? (
              <aside className="hidden lg:block space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="h-16 w-16 overflow-hidden rounded-xl bg-[#f5f8f7]">
                    <img
                      src={(car.photos && car.photos[0]) || '/cars/1.png'}
                      alt={`${car.make} ${car.model}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-[#064F3B]">
                      {car.make} {car.model}
                    </h2>
                    <p className="text-sm text-[#064F3B]/70">{car.year} • {car.carType}</p>
                  </div>
                </div>

                

                <div className="hidden md:block">
                  <div className="space-y-3 rounded-2xl bg-[#f9fbfa] p-4 text-sm text-[#064F3B]/80">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-black" />
                      <div>
                        <p className="font-semibold">Pickup</p>
                        <p>
                          {rentalSummary?.start
                            ? rentalSummary.start.toLocaleString()
                            : 'Pickup date to be confirmed'}
                        </p>
                        <p>{car.location || 'Pickup location confirmed after booking.'}</p>
                      </div>
                    </div>
                    <div className="flex justify-center text-[#C9A36A]">
                      <FaLongArrowAltDown className="h-8 w-8" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-gray-500" />
                      <div>
                        <p className="font-semibold">Return</p>
                        <p>
                          {rentalSummary?.end
                            ? rentalSummary.end.toLocaleString()
                            : 'Return date to be confirmed'}
                        </p>
                        <p>{filters?.dropoffAddress || car.location || 'Drop-off to be confirmed.'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 p-4 text-sm text-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-[#f6f6f6]">
                      <img src="/logo.png" alt="Brand" className="h-full w-full object-cover" />
                    </div>
					{formData ? (
						<div>
							<p className="font-semibold text-gray-800">{formData.fullName}</p>
							<p className="text-xs text-gray-500">{formData.phoneNumber} • {formData.email}</p>
							{formData.drivingLicenseNumber ? <p>License: {formData.drivingLicenseNumber}</p> : null}
						</div>
					) : null}
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200">
                  <button className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold text-gray-700">
                    Promo code
                    <span className="text-xs font-normal text-[#C9A36A]">Add</span>
                  </button>
                  <div className="space-y-3 border-t border-gray-200 px-5 py-4 text-sm font-semibold text-gray-700">
                    <div className="flex justify-between">
                      <span>
                        {new Intl.NumberFormat(undefined, {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(Number(car.dailyRate || 0))}
                        {rentalSummary?.days ? ` × ${rentalSummary.days}d` : ''}
                      </span>
                      <span>
                        {new Intl.NumberFormat(undefined, {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(rentalSummary?.subtotal || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-normal text-gray-500">
                      <span>Taxes & fees</span>
                      <span>
                        {new Intl.NumberFormat(undefined, {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(150)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 px-5 py-4 text-sm font-bold text-gray-800">
                    <span>Total charges</span>
                    <span>
                      {new Intl.NumberFormat(undefined, {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0,
                      }).format((rentalSummary?.total || 0))}
                    </span>
                  </div>
                </div>
              </aside>
            ) : (
              <aside className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-[#064F3B]/70">
                Please choose a vehicle before continuing to checkout.
              </aside>
            )}
          </div>
        </div>
      </main>
      <Footer />
	  <ConfirmModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}
