import { FaSearch, FaRegCreditCard, FaRegClock, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const steps = [
  {
    icon: <FaSearch className="hidden md:block mb-6 text-6xl" />,
    title: "Step 1",
    headline: "Browse Cars",
    description:
      "Find the right car in seconds with smart search filters. Save time with tailored results.",
  },
  {
    icon: <FaRegCreditCard className="hidden md:block mb-6 text-6xl" />,
    title: "Step 2",
    headline: "Book Online",
    description:
      "Pay securely, whether as a guest or with an account. Book with confidence.",
  },
  {
    icon: <FaRegClock className="hidden md:block mb-6 text-6xl" />,
    title: "Step 3",
    headline: "Drive Away",
    description:
      "Enjoy your trip with easy booking, reminders, and instant notifications all on your phone.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function HowItWork() {
  return (
    <section
      id="services"
      className=" bg-[#F2F2F2] py-10"
    >
      <div
        className="
          max-w-[90%] mx-auto min-h-[100svh] flex items-center justify-center"
      >
		<div 
			className="
			flex flex-col gap-16
			md:justify-center"
		>
			<motion.header
				className="text-center"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.5 }}
				transition={{ duration: 0.5, ease: "easeOut" }}
			>
			<h2 className="mb-3 md:mb-4 text-3xl md:text-5xl font-bold">
				How It Works – and Why Choose Us
			</h2>
			<p className="text-gray-700">
				Simple, Fast, Reliable. Book, Pay, and Drive in just 3 steps with features that set us apart.
			</p>
			</motion.header>

			<motion.div
			className="
				relative
				grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
				gap-6 md:gap-8
				place-items-center
			"
			variants={containerVariants}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.3 }}
			>
			{steps.map((step, index) => (
				<motion.div
					key={step.title}
					variants={cardVariants}
					className="flex flex-col justify-center md:items-center"
				>
					{step.icon}
					<h3 className="hidden md:block text-xl font-semibold">{step.title}</h3>
					<p className="mb-2 md:mb-3 font-medium text-left md:text-center">{step.headline}</p>
					<p className="rounded-lg bg-[#E6E6E6] px-5 py-6 md:px-6 md:py-8 text-left hover:bg-[#DADADA] transition">
						{step.description}
					</p>
				</motion.div>
			))}
			{/* decorative arrows remain static */}
			<FaArrowRight
				aria-hidden
				className="hidden md:block absolute left-[31%] top-1/3 -translate-y-1/2 text-5xl text-gray-500"
			/>
			<FaArrowRight
				aria-hidden
				className="hidden md:block absolute left-[64%] top-1/3 -translate-y-1/2 text-5xl text-gray-500"
			/>
			</motion.div>
		</div>
      </div>
    </section>
  );
}
