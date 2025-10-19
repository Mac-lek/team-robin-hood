import { useState } from "react";
import { RiShareBoxLine } from "react-icons/ri";
import { motion } from "framer-motion";
import { faqs } from "../data/helpData";

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export function HelpSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div id="help" className="max-w-[90%] mx-auto lg:container items-center my-10">
      <motion.section
        className="grid md:grid-cols-2 gap-8 p-8 bg-[#F2F2F2] rounded-[20px] shadow-lg w-full"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <motion.div
          className="flex flex-col gap-9 items-center md:items-start"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
        >
          <div className="bg-[#E6E6E6] flex flex-col gap-1 px-4 py-5 rounded-[10px] w-full md:w-[338px] text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold">Need Help?</h2>
            <p className="text-gray-700">Quick answers to common questions</p>
          </div>

          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          >
            <img
              src="/help-car.png"
              alt="Car rental"
              className="object-cover w-full rounded-[12px]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-4 md:gap-5"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {faqs.map((faq, index) => {
            const isActive = index === activeIndex;
            const answerLines = Array.isArray(faq.answer) ? faq.answer : [faq.answer];

            return (
              <motion.button
                variants={itemVariants}
                key={faq.question}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`w-full rounded-[10px] transition text-left focus:outline-none ${
                  isActive
                    ? "bg-[#317764] text-white flex flex-col gap-2 px-6 py-8"
                    : "bg-[#E6E6E6] py-3 px-5 flex justify-between items-center hover:bg-[#DADADA] text-[#344f1f]"
                }`}
                aria-expanded={isActive}
              >
                {isActive ? (
                  <>
                    <div className="flex justify-between items-start gap-4">
                      <h4 className="text-lg md:text-xl font-bold">
                        {faq.question}
                      </h4>
                      <RiShareBoxLine className="w-5 h-5 flex-shrink-0 text-white" />
                    </div>
                    {answerLines.map((line, lineIndex) => (
                      <p
                        key={`${faq.question}-${lineIndex}`}
                        className={`text-sm md:text-base ${lineIndex > 0 ? "mt-2" : ""}`}
                      >
                        {line}
                      </p>
                    ))}
                  </>
                ) : (
                  <>
                    <span className="text-base md:text-lg font-semibold">
                      {faq.question}
                    </span>
                    <RiShareBoxLine className="w-5 h-5 text-[#317764]" />
                  </>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </motion.section>
    </div>
  );
}
