import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Reservation from './pages/Reservation'
import Fleet from './pages/Fleet'
import Payment from './pages/Payment'
import Report from './pages/Report'
import AddCarModal from './modals/AddCar'


function App() {
	const [openSidebar, setOpenSidebar] = useState(false);
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<div className='bg-[#F4E9D8] min-h-screen flex flex-col'>
				<div className='w-full max-w-[90%] mx-auto pt-8 flex-1 flex flex-col min-h-0'>
					<Header onOpenSidebar={() => setOpenSidebar(true)} onAddCar={() => setIsOpen(true)} />
					<div className="flex-1 py-4 flex gap-4 min-h-0 overflow-hidden">
						<Sidebar openSidebar={openSidebar} onClose={() => setOpenSidebar(false)} />
						<main className="flex-1 max-h-[calc(100vh-8rem)] overflow-auto bg-white rounded-3xl p-4 shadow-sm">
							<Routes>
								<Route default element={<Navigate to="/dashboard" />} />
								<Route path="/" element={<Navigate to="/dashboard" />} />
								<Route path="/dashboard" element={<Dashboard />} />
								<Route path="/reservations" element={<Reservation />} />
								<Route path="/fleets" element={<Fleet />} />
								<Route path="/payments" element={<Payment />} />
								<Route path="/reports" element={<Report />} />
								{/* <Route path="/settings" element={<Settings />} />
								<Route path="/help" element={<Help />} />
								<Route path="/logout" element={<Logout />} /> */}
								{/* <Route path="/login" element={<Login />} /> */}
								<Route path="/*" element={<Navigate to="/dashboard" />} /> {/* catch all, Should be updated with 404 page */}
							</Routes>
							<AddCarModal isOpen={isOpen} onClose={() => setIsOpen(false)} onSubmit={(payload) => {}} />
						</main>
					</div>
				</div>
			</div>
		</>
	)
}

export default App
