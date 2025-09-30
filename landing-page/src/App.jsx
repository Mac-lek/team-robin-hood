
import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import { HelpSection } from "./components/HelpSection"
import { Footer } from "./components/Footer"
import HowItWork from "./components/HowItWork"
import CarCollection from "./components/CarCollection"


function App() {
 
  return (
    <>

		{/* <h1 className="text-3xl font-bold underline ubuntu">Team RobinHood Landing Page</h1>
		<p className="ubuntu">Landing Page Assets</p>
		<img src="logo.png" alt="Logo" />
		<img src="logo1.png" alt="Logo" />
		<img src="col1.png" alt="collection" />
		<img src="col2.png" alt="collection" />
		<img src="col3.png" alt="collection" />
		<img src="help-car.png" alt="help-car" />
		<img src="hero.png" alt="hero" /> */}

		

		<div>
			{/*Drop all section here for constitency */}

		{/* background for the Navbar & Hero together on desktop view */}
		<div className="hidden lg:block bg-[url('/hero.png')] bg-cover bg-center h-screen">
		<Navbar />
		<HeroSection />
		</div>

		{/* background for the Hero only on mobile view */}
		<div className="block lg:hidden">
		<Navbar />
		<section className="bg-[url('/Hero-bg-for-mobile.png')] bg-cover bg-center h-screen mt-0">
			<HeroSection />
		</section>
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
