import {Footer} from "./components/Footer"
import Header from "./components/Header"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import { Routes, Route } from 'react-router-dom'

function App() {
 
  return (
    <>
		<div className="relative flex flex-col">
			<Header />
			{/* Spacer for fixed header height */}
			<div className="h-20 lg:h-28" aria-hidden="true" />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/contact" element={<Contact />} />
			</Routes>
			<Footer />
		</div>
    </>
  )
}

export default App
