export function HeroSection() {
  return (
    <section className="relative flex flex-1 bg-[url('/hero-mobile.png')] md:bg-[url('/hero.png')] bg-no-repeat bg-center bg-cover py-20 px-6 md:items-end items-start w-full text-white overflow-hidden">
		<div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      <div className="z-3 max-w-7xl w-full mx-auto">
        <div className="flex flex-col gap-5 max-w-[550px]"> 
          <h1 className="text-5xl font-bold">Quick and affordable car rentals</h1> 
          <div className="flex flex-col gap-2 md:flex-row md:items-center"> 
            <button className="bg-[#C9A36A]"> Rent a car now </button> 
            <p className="font-bold">Not ready to sign up? Book as guest</p> 
          </div> 
        </div> 
      </div>
    </section>
  );
}

