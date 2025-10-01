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
		<div className="relative flex flex-col justify-between">
			<div className="min-h-screen flex flex-col justify-between">
				<Header />
				<HeroSection />
			</div>
			<Overlay />
			<HowItWork />
			<CarCollection />
			<HelpSection />
			<Footer />
		</div>
    </>
  )
}

export default App
