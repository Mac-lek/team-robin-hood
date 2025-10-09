import { MdCall, MdLocationOn } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import { useState } from "react";

export default function Contact() {
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [message, setMessage] = useState("");

	return (
		<>
			<div className="w-full">
				<img src="/map.jpg" className="w-full h-full object-contain" />
			</div>
			<div className="flex flex-col lg:flex-row items-start w-full gap-10 px-6 lg:px-16 my-20">
				<div className="w-full lg:w-2/3 p-8 bg-[#FEFAFA] rounded-2xl shadow-lg border border-slate-200">
					<h2 className="font-bold text-3xl mb-10 text-gray-800">Get in touch with us</h2>
					<form className="space-y-6">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div className="relative">
								<input
									type="text"
									id="firstName"
									className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
									placeholder="First Name*"
									value={firstName}
									onChange={(e) => setFirstName(e.target.value)}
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
									onChange={(e) => setLastName(e.target.value)}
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
								onChange={(e) => setEmail(e.target.value)}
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
								className="peer w-full border border-gray-300 rounded-lg p-3 pt-5 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
								placeholder="Phone Number*"
								inputMode="numeric"
								value={phone}
								onChange={(e) => setPhone(e.target.value)}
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
								onChange={(e) => setMessage(e.target.value)}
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
		</>
	);
}
