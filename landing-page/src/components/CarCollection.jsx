import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";

const BASE_URL = import.meta.env.VITE_APP_URL;

const cars = [
  {
    image: "col1.png",
    alt: "Toyota Hilux 2022",
    description: "Toyota Hilux 2022 200mk/h",
    price: "₦850/d",
  },
  {
    image: "col2.png",
    alt: "Toyota Camry 2022",
    description: "Toyota Camry 2022 200mk/h",
    price: "₦850/d",
  },
  {
    image: "col3.png",
    alt: "Mercedes Benz GLE 64",
    description: "Mercedes Benz GLE 64 240mk/h",
    price: "₦850/d",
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
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export function CarCollection() {
  return (
    <motion.section
      id="collections"
      className="bg-[#dddddd] py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
    >
		<div className="max-w-[90%] flex mx-auto lg:container gap-16 flex-col justify-start items-start">
			<motion.div
				className="flex items-center w-full justify-between"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.4 }}
				transition={{ duration: 0.5, ease: "easeOut" }}
			>
				<div className="flex items-center justify-between w-full">	
					<h2 className="text-3xl lg:text-4xl font-bold">
						Our Car Collections	
					</h2>
					<FaChevronDown className="ml-3 mt-1 text-[17px] text-gray-600 md:hidden" />

					<a
						href={`${BASE_URL}/cars`}
						className="hidden items-center text-[15px] font-medium text-[#317764] md:flex"
					>
						See All Collection <span className="ml-2"><FaChevronRight /></span>
					</a>
				</div>
			</motion.div>
			<motion.div
				className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8 items-start w-full"
				variants={containerVariants}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.2 }}
			>
				{cars.map((car) => (
					<motion.article
						key={car.alt}
						variants={cardVariants}
						whileHover={{ y: -6, scale: 1.01 }}
						className="flex flex-col"
					>
						<div className="overflow-hidden shadow-lg rounded-[12px]">
							<div className="aspect-[1/1] w-full">
								<img
									src={car.image}
									alt={car.alt}
									className="h-full w-full rounded-[12px] object-cover"
								/>
							</div>
						</div>
						<p className="mt-3 text-lg text-gray-700">
							{car.description} <span className="text-[20px] font-medium">{car.price}</span>
						</p>
					</motion.article>
				))}
			</motion.div>
		</div>
    </motion.section>
  );
}
