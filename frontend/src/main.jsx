import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import FingerprintJS from '@fingerprintjs/fingerprintjs';


(async () => {
	try {
	  const fp = await FingerprintJS.load();
	  const result = await fp.get();
	  const visitorId = result.visitorId;
  
	  console.log("Visitor ID:", visitorId);
  
	  // Save in localStorage for reuse
	  localStorage.setItem('guestVisitorId', visitorId);
  
	  // Send to backend guest-session API
	  await fetch('/api/guest-session', { // replace with actual backend url
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ visitorId })
	  });
	} catch (err) {
	  console.error("Failed to get or send visitor ID:", err);
	}
  })();

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
