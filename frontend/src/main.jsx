import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from "react-router-dom";
import FingerprintJS from '@fingerprintjs/fingerprintjs';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

(async () => {
	try {
	  const fp = await FingerprintJS.load();
	  const result = await fp.get();
	  const visitorId = result.visitorId;
  
	  console.log("Visitor ID:", visitorId);
  
	  // Save in localStorage for reuse
	  localStorage.setItem('guestVisitorId', visitorId);
 
	  // Send to backend guest-session API (if endpoint exists)
	  try {
		await fetch(`${API_BASE}/api/guest-session`, {
		  method: 'POST',
		  headers: { 'Content-Type': 'application/json' },
		  credentials: 'include',
		  body: JSON.stringify({ visitorId })
		});
	  } catch (networkErr) {
		console.warn("Guest session endpoint unavailable:", networkErr?.message || networkErr);
	  }
	} catch (err) {
	  console.error("Failed to get or send visitor ID:", err);
	}
})();

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
