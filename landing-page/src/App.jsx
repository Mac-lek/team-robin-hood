
import HeroSection from "./components/HeroSection"
import { HelpSection } from "./components/HelpSection"
import { Footer } from "./components/Footer"
import HowItWork from "./components/HowItWork"
import CarCollection from "./components/CarCollection"
import Header from "./components/Header"


function App() {
 
  return (
    <>
		<Header />
		<div>
			{/*Drop all section here for constitency */}
			
			<HeroSection />
			<HowItWork />
			<CarCollection />
			<HelpSection />
			<Footer />
		</div>

    </>
  )
}

export default App
