export function HeroSection() {
  return (
    <section className="relative flex md:items-end justify-start bg-[url('/hero-mobile.png')] md:bg-[url('/hero.png')] bg-no-repeat bg-center bg-cover py-28 px-6 min-h-[100svh] text-white">
		<div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      <div className="z-3 max-w-[90%] w-full mx-auto">
        <div className="flex flex-col gap-5 max-w-[550px]"> 
          <h1 className="text-5xl font-bold">Quick and affordable car rentals</h1> 
          <div className="flex flex-col gap-2 md:flex-row md:items-center"> 
            <button
              type="button"
              className="bg-[#C9A36A] rounded-lg"
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
            > Rent a car now </button> 
            <p className="font-bold">Not ready to sign up? Book as guest</p> 
          </div> 
        </div> 
      </div>
    </section>
  );
}
