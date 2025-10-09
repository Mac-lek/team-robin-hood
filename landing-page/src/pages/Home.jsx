import { CarCollection } from "../components/CarCollection";
import { HelpSection } from "../components/HelpSection";
import { HeroSection } from "../components/HeroSection";
import { HowItWork } from "../components/HowItWork";
import { Overlay } from "../components/Overlay";

export default function Home() {
	return (
		<>
			<HeroSection />
			<Overlay />
			<HowItWork />
			<CarCollection />
			<HelpSection />
		</>
	)
}
