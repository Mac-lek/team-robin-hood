import { SignupFooter } from "../SignUp/SignupFooter"
import { Link } from "react-router-dom"
import { FaLessThan } from "react-icons/fa"
import { FaGreaterThan } from "react-icons/fa"
import { FaRegUser } from "react-icons/fa"
import { FaCamera } from "react-icons/fa"
import { FaChevronRight } from "react-icons/fa"


const MyProfile = () => {

    const profile = [
      {
      name: "Booking History"
      },
      {
        name: "Downloads"
      },
      {
        name: "Languages"
      },
      {
        name: "Clear History"
      },
      { name: "Log Out" }
         
    ]

  return (
    <section>
      <div className="h-20 lg:h-28 flex items-center mx-auto max-w-[90%]">
      <img src="/logo1.png" alt="logo" className="h-8 w-auto md:10" />
      </div>

        {/* mobile */}
      <div className="flex md:hidden justify-between  items-center mx-auto max-w-[90%] text-[#3a3a3a] text-2xl font-semibold">
        <Link to="/"><FaLessThan className=""/></Link>
        <h2 className="">My Profile</h2>
      </div>
      {/* desktop */}
      <div className="hidden md:flex md:justify-start items-center mx-auto max-w-[90%] text-[#3a3a3a] text-2xl font-semibold">
        <Link to="/"><FaLessThan /></Link>
        <h2 className="mx-auto">My Profile</h2>
      </div>

      <div className="flex gap-5 md:gap-10 justify-center md:justify-start w-[70%] md:w-[65%] mx-auto mt-15 mb-15">
      <div className="relative bg-[#EAEAEA] p-[15px] md:p-3 h-fit">
          <FaRegUser className="text-7xl md:text-9xl"/>
          <FaCamera className="absolute bottom-1 right-1"/>
      </div>
      <div className="flex flex-col gap-1 justify-center">
          <p className="ubuntu text-[18px] md:text-[30px]  text-[#064F3B] leading-none">Team Robinhood</p>
          <p className="ubuntu text-[#064F3B] text-[15px]">teamrobinhood@gmail.com</p>
          <p className="text-1xl text-[#064F3B]">Booking ID; 123DE34</p>
          <button className="bg-[#C9A36A] text-white py-1 px-2 rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-fit">Edit Profile</button>
      </div>
      </div>

      {profile.map((item, id) => 
      <div key={id} className="flex flex-col mt-5 text-1xl text-[#3a3a3a] w-[80%] mx-auto md:w-[75%] md:mx-auto">
        <div className="flex justify-between items-center text-[20px]">
        <div>
          {item.name}
        </div>
          <div>
            <FaChevronRight />
          </div>
        </div>
        </div>
        )}

      <SignupFooter />
    </section>
  )
}

export default MyProfile
