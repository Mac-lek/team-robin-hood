import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Reservation from './pages/Reservation'
import Fleet from './pages/Fleet'
import Payment from './pages/Payment'
import Report from './pages/Report'


function App() {
	const [openSidebar, setOpenSidebar] = useState(false);

	return (
		<>
			<div className='bg-[#F4E9D8] min-h-screen flex flex-col'>
				<div className='w-full max-w-[90%] mx-auto pt-13 flex-1 flex flex-col min-h-0'>
					<Header onOpenSidebar={() => setOpenSidebar(true)} />
					<div className="flex-1 py-4 flex gap-4 min-h-0 overflow-hidden">
						<Sidebar openSidebar={openSidebar} onClose={() => setOpenSidebar(false)} />
						<main className="flex-1 min-h-0 overflow-auto bg-white rounded-3xl p-4 shadow-sm">
							<Routes>
								<Route default element={<Navigate to="/dashboard" />} />
								<Route path="/" element={<Navigate to="/dashboard" />} />
								<Route path="/dashboard" element={<Dashboard />} />
								<Route path="/reservation" element={<Reservation />} />
								<Route path="/fleet" element={<Fleet />} />
								<Route path="/payment" element={<Payment />} />
								<Route path="/report" element={<Report />} />
								{/* <Route path="/settings" element={<Settings />} />
								<Route path="/help" element={<Help />} />
								<Route path="/logout" element={<Logout />} /> */}
							</Routes>
						</main>
					</div>
				</div>
			</div>
		</>
	)
}

export default App
