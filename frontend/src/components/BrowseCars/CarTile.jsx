import React from "react";
import { motion } from "framer-motion";

export default function CarTile({ title, price, imageSrc, tag, status, fit = "cover", onSelect }) {
  const imgFitClass = fit === "contain" ? "object-contain" : "object-cover";

  const handleClick = (e) => {
    e.preventDefault();
    if (onSelect) {
      onSelect();
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex h-full flex-col max-w-[500px] p-4 shadow-md rounded-lg bg-white/90"
    >
      <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-white flex items-center justify-center">
        {status ? (
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            {status}
          </span>
        ) : null}
        {tag ? (
          <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#064F3B]">
            {tag}
          </span>
        ) : null}
        <img
          src={imageSrc}
          loading="lazy"
          alt={title}
          className={`w-full h-full ${imgFitClass}`}
        />
      </div>

      <div className="flex flex-1 flex-col pt-4 gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="text-[#3A3A3A] text-xl line-clamp-2 break-words">
            {title}
          </div>
          <div className="shrink-0 text-[#3A3A3A] font-semibold whitespace-nowrap">
            {price}
          </div>
        </div>

        <div className="mt-auto flex justify-end">
          <button 
            onClick={handleClick}
            className="text-white font-bold bg-[#C9A36A] px-5 py-3 rounded-lg hover:bg-[#b99757] transition-colors"
          >
            Pick me
          </button>
        </div>
      </div>
    </motion.div>
  );
}
