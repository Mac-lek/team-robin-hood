import BrowseCars from "./pages/BrowseCars"
import CarReservation from "./pages/CarReservation"
import Signup from "./pages/Signup"
import { Routes, Route, Navigate } from "react-router-dom"
import SignIn from "./pages/SignIn"
import MyProfile from "./pages/MyProfile"
import EditProfile from "./pages/EditProfile"
import Disclaimer from "./pages/Disclaimer"
import Checkout from "./pages/Checkout"
import Refund from "./pages/Refund"
import Privacy from "./pages/Privacy"
import TermsCondition from "./pages/TermsCondition"
import ResetPassword from "./pages/ResetPassword"
import GuestSignup from "./pages/GuestSignup"
import BookingHistory from "./pages/BookingHistory"
import PaymentHistory from "./pages/PaymentHistory"

/**
 * Every Image used in the project is stored in the public folder
 * Add will be replaced with the actual images coming from the backend
 * Also image will be deleted once that setup is done
 */



function App() {

  return (
    <>
		<div className="relative flex flex-col">
			

			<div className="" aria-hidden="true" />
			<Routes>
				<Route default element={<Navigate to="/cars" />} />
				<Route path="/cars" element={<BrowseCars />} />
				<Route path="/reserve" element={<CarReservation />} />
				<Route path="/signup" element={<Signup />} />
				<Route path="/signin" element={<SignIn />} />
				<Route path="/profile" element={<MyProfile />} />
				<Route path="/editprofile" element={<EditProfile />} />
				<Route path="/disclaimer" element={<Disclaimer />} />
			<Route path="/checkout" element={<Checkout />} />
			<Route path="/reservations" element={<BookingHistory />} />
			<Route path="/payments" element={<PaymentHistory />} />
				<Route path="/refund" element={<Refund />} />
				<Route path="/privacy" element={<Privacy />} />
				<Route path="/terms" element={<TermsCondition />} />
				<Route path="/reset-password" element={<ResetPassword />} />
				<Route path="/complete-guest-signup" element={<GuestSignup />} />
				<Route path="/*" element={<Navigate to="/cars" />} /> {/* catch-all route (should be changed to 404 page) */}
			</Routes>
			
		</div>
    </>
  )
}

export default App
