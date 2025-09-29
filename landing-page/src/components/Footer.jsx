import { useState } from "react";
import { FiChevronDown, FiFacebook, FiYoutube } from "react-icons/fi";
import { FaFacebook, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const company = [
  { label: "How it works", href: "#" },
  { label: "Cars & pricing", href: "#" },
  { label: "Help", href: "#" },
  { label: "Contact Us", href: "#" },
];

const makes = [
  { label: "Toyota", href: "#" },
  { label: "Honda", href: "#" },
  { label: "Ford", href: "#" },
  { label: "Hyundai", href: "#" },
  { label: "Nissan", href: "#" },
  { label: "BMW", href: "#" },
];

const categories = [
  { label: "Economy", href: "#" },
  { label: "Family", href: "#" },
  { label: "Business", href: "#" },
  { label: "Lifestyle", href: "#" },
  { label: "Luxury", href: "#" },
];

const serving = [
  { label: "Ibadan", href: "#" },
  { label: "Ogun", href: "#" },
  { label: "Lekki", href: "#" },
  { label: "Ajah", href: "#" },
  { label: "Awoyaya", href: "#" },
  { label: "Mile 2", href: "#" },
  { label: "Ikeja", href: "#" },
];

function Section({ title, items, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="w-[95%] mx-auto">
      {/* Mobile header */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 md:hidden"
        aria-expanded={open}
      >
        <span className="font-semibold text-neutral-900">{title}</span>
        <FiChevronDown
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Mobile body */}
      <div className={`md:hidden ${open ? "block" : "hidden"} pb-4`}>
        <ul className="space-y-3">
          {items.map((it) => (
            <li key={it.label}>
              <a
                href={it.href}
                className="text-neutral-600 hover:text-neutral-900"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop */}
      <div className="hidden md:block">
        <h4 className="mb-4 font-semibold text-neutral-900">{title}</h4>
        <ul className="space-y-3">
          {items.map((it) => (
            <li key={it.label}>
              <a
                href={it.href}
                className="text-neutral-600 hover:text-neutral-900"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="m-h-screen py-5">
		<div className="bg-[#C5C5C5] text-[#3A3A3A]">
			<div className="mx-auto max-w-7xl py-15">
				{/* Desktop grid */}
				<div className="hidden grid-cols-4 gap-10 md:grid">
					<Section title="Company" items={company} />
					<Section title="Makes" items={makes} />
					<Section title="Categories" items={categories} />
					<Section title="Serving" items={serving} />
				</div>

				{/* Mobile accordions */}
				<div className="md:hidden">
				<Section title="Company" items={company} />
				<Section title="Makes" items={makes} />
				<Section title="Categories" items={categories} />
				<Section title="Serving" items={serving} />
				</div>
			</div>
		</div>
      

      
		
		<div className="mx-auto flex max-w-7xl py-10 flex-col gap-3 md:flex-row md:items-center md:justify-between">
			<div className="text-sm text-[#3A3A3A] text-center md:text-left">
				&copy; {year} C Car Connect Lagos ·{" "}
				<a href="#" className="hover:underline">
				Privacy
				</a>{" "}·{" "}
				<a href="#" className="hover:underline">
				Terms
				</a>{" "}·{" "}
				<a href="#" className="hover:underline">
				Sitemap
				</a>
			</div>

			<div className="flex items-center gap-4 justify-center md:justify-end">
				<a
				href="#"
				aria-label="Facebook"
				className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
				>
				<FaFacebook />
				</a>
				<a
				href="#"
				aria-label="Twitter"
				className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
				>
				<FaXTwitter />
				</a>
				<a
				href="#"
				aria-label="WhatsApp"
				className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
				>
				<FaWhatsapp />
				</a>
				<a
				href="#"
				aria-label="YouTube"
				className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:bg-neutral-50"
				>
				<FaYoutube />
				</a>
			</div>
		</div>
    </footer>
  );
}
