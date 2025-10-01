import {HeroSection} from "./components/HeroSection"
import { HelpSection } from "./components/HelpSection"
import { Footer } from "./components/Footer"
import { HowItWork } from "./components/HowItWork"
import {CarCollection} from "./components/CarCollection"
import Header from "./components/Header"
import { Overlay } from "./components/Overlay"

function App() {
 
  return (
    <>
		<Header />
		<div>
			{/*Drop all section here for constitency */}
			
			<div id="hero-wrap" className="relative">
				<HeroSection />
				<Overlay />
			</div>
			<HowItWork />
			<CarCollection />
			<HelpSection />
			<Footer />
		</div>

    </>
  )
}

export default App
