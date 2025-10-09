import { MdCall, MdLocationOn } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [message, setMessage] = useState("");

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSuccess, setIsSuccess] = useState(false);

	// Refs for focusing invalid fields
	const firstNameRef = useRef(null);
	const lastNameRef = useRef(null);
	const emailRef = useRef(null);
	const phoneRef = useRef(null);
	const messageRef = useRef(null);
  
	const handlePhoneChange = (e) => {
	  const digits = e.target.value.replace(/\D/g, "");
	  setPhone(digits);
	};


	const handleSubmit = (e) => {
		e.preventDefault();
		const allFilled =
		firstName.trim() &&
		lastName.trim() &&
		email.trim() &&
		phone.trim() &&
		message.trim()
  
		const phoneValid = /^\d+$/.test(phone);
		const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

		if (allFilled && phoneValid && emailValid) {
			setIsSubmitting(true);

			setTimeout(() => {
				setIsSubmitting(false);
				setIsSuccess(true);

				setFirstName("");
				setLastName("");
				setEmail("");
				setPhone("");
				setMessage("");

				// Auto-close modal after a few seconds
				setTimeout(() => setIsSuccess(false), 2500);
			}, 2000);
		} else {
			const focusAndScroll = (ref) => {
				if (ref?.current) {
				  ref.current.focus();
				  ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
				}
			};
	
			if (!firstName.trim()) {
			focusAndScroll(firstNameRef);
			} else if (!lastName.trim()) {
			focusAndScroll(lastNameRef);
			} else if (!email.trim() || !emailValid) {
			focusAndScroll(emailRef);
			} else if (!phone.trim() || !phoneValid) {
			focusAndScroll(phoneRef);
			}
			console.error("Please complete all fields with valid values");
		}
	};

	return (
		<>
			<div className="w-full">
				<img src="/map.jpg" className="w-full h-full object-contain" alt="Map" />
			</div>

			<div className="flex flex-col lg:flex-row items-start w-full gap-10 px-6 lg:px-16 my-20">
				<div className="w-full lg:w-2/3 p-8 bg-[#FEFAFA] rounded-2xl shadow-lg border border-slate-200">
					<h2 className="font-bold text-3xl mb-10 text-gray-800">
						Get in touch with us
					</h2>

					<form className="space-y-6" onSubmit={handleSubmit}>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div className="relative">
								<input
									type="text"
									id="firstName"
									className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
									placeholder="First Name*"
									value={firstName}
									onChange={(e) => setFirstName(e.target.value)}
									ref={firstNameRef}
									required
								/>
								<label
									htmlFor="firstName"
									className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
										peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
										peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
										peer-focus:text-[#C9A36A] bg-[#FEFAFA] px-1"
								>
									First Name*
								</label>
							</div>

							<div className="relative">
								<input
									type="text"
									id="lastName"
									className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
									placeholder="Last Name*"
									value={lastName}
									ref={lastNameRef}
									onChange={(e) => setLastName(e.target.value)}
									required
								/>
								<label
									htmlFor="lastName"
									className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
										peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
										peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
										peer-focus:text-[#C9A36A] bg-[#FEFAFA] px-1"
								>
									Last Name*
								</label>
							</div>
						</div>

						<div className="relative">
							<input
								type="email"
								id="email"
								className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
								placeholder="Email*"
								value={email}
								ref={emailRef}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
							<label
								htmlFor="email"
								className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
									peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
									peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
									peer-focus:text-[#C9A36A] bg-[#FEFAFA] px-1"
							>
								Email*
							</label>
						</div>

						<div className="relative">
							<input
								type="text"
								id="phone"
								inputMode="numeric"
								className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
								placeholder="Phone Number*"
								value={phone}
								onChange={handlePhoneChange}
								ref={phoneRef}
								required
							/>
							<label
								htmlFor="phone"
								className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
									peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
									peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
									peer-focus:text-[#C9A36A] bg-[#FEFAFA] px-1"
							>
								Phone Number*
							</label>
						</div>

						<div className="relative">
							<textarea
								id="message"
								className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent min-h-32"
								placeholder="Message*"
								value={message}
								ref={messageRef}
								onChange={(e) => setMessage(e.target.value)}
								required
							/>
							<label
								htmlFor="message"
								className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
									peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
									peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
									peer-focus:text-[#C9A36A] bg-[#FEFAFA] px-1"
							>
								Message*
							</label>
						</div>

						<button
							type="submit"
							className="w-full bg-[#C9A36A] hover:bg-[#B88E56] text-white font-semibold py-3 rounded-lg transition"
						>
							Submit
						</button>
					</form>
				</div>


				<div className="w-full lg:w-1/3 p-8 bg-[#FBFBFB] rounded-2xl shadow-lg border border-slate-200 space-y-6">
					<h2 className="font-bold text-3xl text-gray-800 mb-6">Contact</h2>

					<div className="flex items-center gap-3 text-gray-700">
						<MdCall className="text-[#C9A36A] text-xl" />
						<span>+234 7066-444-053</span>
					</div>

					<div className="flex items-center gap-3 text-gray-700">
						<MdLocationOn className="text-[#C9A36A] text-xl" />
						<span>449 Olaribiro Off Alade, Ikeja</span>
					</div>

					<div className="flex items-start gap-3 text-gray-700">
						<FaRegClock className="text-[#C9A36A] text-xl mt-1" />
						<div className="flex flex-col gap-1">
							<div>
								<span className="font-semibold">Mon - Fri:</span> 9:00 AM - 6:00 PM
							</div>
							<div>
								<span className="font-semibold">Sat - Sun:</span> 10:00 AM - 5:00 PM
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Success Loader */}
			<AnimatePresence>
				{(isSubmitting || isSuccess) && (
					<motion.div
						className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					>
						<motion.div
							className="bg-white p-10 rounded-2xl flex flex-col items-center justify-center shadow-lg"
							initial={{ scale: 0.8, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.8, opacity: 0 }}
						>
							{isSubmitting && (
								<div className="flex flex-col items-center">
									<div className="w-12 h-12 border-4 border-[#C9A36A] border-t-transparent rounded-full animate-spin"></div>
									<p className="text-[#C9A36A] mt-4 font-semibold text-lg">Processing...</p>
								</div>
							)}

							{isSuccess && (
								<motion.div
									className="flex flex-col items-center"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
								>
									<motion.div
										initial={{ scale: 0 }}
										animate={{ scale: 1 }}
										transition={{ type: "spring", stiffness: 300, damping: 20 }}
										className="w-14 h-14 rounded-full border-4 border-[#C9A36A] flex items-center justify-center"
									>
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
											strokeWidth={3}
											stroke="#C9A36A"
											className="w-8 h-8"
										>
											<path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
										</svg>
									</motion.div>
									<p className="text-[#C9A36A] mt-4 font-semibold text-lg">Successful</p>
								</motion.div>
							)}
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
