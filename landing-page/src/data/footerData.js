const APP_URL = import.meta.env.VITE_APP_URL || "http://localhost:5173";

export const company = [
	{ label: "How it works", href: "/#services" },
	{ label: "Cars & pricing", href: "/#collections" },
	{ label: "Help", href: "/#help" },
	{ label: "Contact Us", href: "contact" },
  ];
  
export const makes = [
	{ label: "Toyota", href: `${APP_URL}/cars` },
	{ label: "Honda", href: `${APP_URL}/cars` },
	{ label: "Ford", href: `${APP_URL}/cars` },
	{ label: "Hyundai", href: `${APP_URL}/cars` },
	{ label: "Nissan", href: `${APP_URL}/cars` },
	{ label: "BMW", href: `${APP_URL}/cars` },
];

export const categories = [
	{ label: "Economy", href: `${APP_URL}/cars` },
	{ label: "Family", href: `${APP_URL}/cars` },
	{ label: "Business", href: `${APP_URL}/cars` },
	{ label: "Lifestyle", href: `${APP_URL}/cars` },
	{ label: "Luxury", href: `${APP_URL}/cars` },
];

export const serving = [
	{ label: "Ibadan", href: `${APP_URL}/cars?pickupLocation=Ibadan` },
	{ label: "Ogun", href: `${APP_URL}/cars?pickupLocation=Ogun` },
	{ label: "Lekki", href: `${APP_URL}/cars?pickupLocation=Lekki` },
	{ label: "Ajah", href: `${APP_URL}/cars?pickupLocation=Ajah` },
	{ label: "Awoyaya", href: `${APP_URL}/cars?pickupLocation=Awoyaya` },
	{ label: "Mile 2", href: `${APP_URL}/cars?pickupLocation=Mile 2` },
	{ label: "Ikeja", href: `${APP_URL}/cars?pickupLocation=Ikeja` },
	{ label: "Lagos", href: `${APP_URL}/cars?pickupLocation=Lagos` },
];

