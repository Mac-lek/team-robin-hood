
const APP_URL = import.meta.env.VITE_LANDING_URL || "http://localhost:5173";

export const company = [
	{ label: "How it works", href: `${APP_URL}/#services` },
	{ label: "Cars & pricing", href: `${APP_URL}/#collections` },
	{ label: "Help", href: `${APP_URL}/#help` },
	{ label: "Contact Us", href: `${APP_URL}/contact` },
  ];
  
export const makes = [
	{ label: "Toyota", href: `/cars` },
	{ label: "Honda", href: `/cars` },
	{ label: "Ford", href: `/cars` },
	{ label: "Hyundai", href: `/cars` },
	{ label: "Nissan", href: `/cars` },
	{ label: "BMW", href: `/cars` },
];

export const categories = [
	{ label: "Economy", href: "/cars" },
	{ label: "Family", href: "/cars" },
	{ label: "Business", href: "/cars" },
	{ label: "Lifestyle", href: "/cars" },
	{ label: "Luxury", href: "/cars" },
];

export const serving = [
	{ label: "Ibadan", href: "/cars?pickupLocation=Ibadan" },
	{ label: "Ogun", href: "/cars?pickupLocation=Ogun" },
	{ label: "Lekki", href: "/cars?pickupLocation=Lekki" },
	{ label: "Ajah", href: "/cars?pickupLocation=Ajah" },
	{ label: "Awoyaya", href: "/cars?pickupLocation=Awoyaya" },
	{ label: "Mile 2", href: "/cars?pickupLocation=Mile 2" },
	{ label: "Ikeja", href: "/cars?pickupLocation=Ikeja" },
	{ label: "Lagos", href: "/cars?pickupLocation=Lagos" },
];

