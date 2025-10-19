import { motion } from "framer-motion";

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.15 },
  },
};

export function HeroSection() {
  return (
    <motion.section
      className="relative flex md:items-end justify-start bg-[url('/hero-mobile.png')] md:bg-[url('/hero.png')] bg-no-repeat bg-center bg-cover py-28 px-6 min-h-[100svh] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="z-3 max-w-[90%] w-full mx-auto">
        <motion.div
          className="flex flex-col gap-5 max-w-[550px]"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
        >
          <h1 className="text-5xl font-bold">Quick and affordable car rentals</h1>
          <motion.div
            className="flex flex-col gap-2 md:flex-row md:items-center"
            variants={ctaVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
          >
            <button
              type="button"
              className="bg-[#C9A36A] rounded-lg"
              onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal"))}
            >
              Rent a car now
            </button>
            <p className="font-bold">Not ready to sign up? Book as guest</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
