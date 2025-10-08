import { useState } from "react";
import { Overlay } from "../components/Overlay"
import AutoChoiceModal from '../modals/AutoChoiceModal';

const InputField = () => {
  const [showModal, SetShowModal] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      SetShowModal(true);
  }
  return (
    
    <section className="pt-10 pb-40 md:pb-30 ">

		<div className="bg-[#e2e2e2] px-8 py-4 mb-15  rounded-lg text-center max-w-[60%] md:max-w-[40%] mx-auto">
			<h2 className="font-semibold text-2xl sm:text-3xl lg:text-4xl  pb-2 ">Great choice !!!</h2>
			<p className="text-sm sm:text-base">Kindly fill in your details</p>
		</div>

	<div className="flex justify-center  items-center mb-28 md:mb-14 bg-[#e2dede] font-medium rounded-sm w-[160px] h-[38px] md:w-[182px] md:h-[43px] p-[10px] mx-auto md:mx-0 md:ml-[10%]">
  <p className="text-[17px] justify-center items-center">When and Where</p>
</div>

    {showModal &&
    <AutoChoiceModal />
    }
		<Overlay />
		


		 <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-120 max-w-[80%] md:max-w-[80%] mx-auto  md:mt-50'>

    
       
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md  outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Nationality
          </label>
          <input
            type="text"
            placeholder="Enter your nationality"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            State of Origin
          </label>
          <input
            type="text"
            placeholder="Enter your state of origin"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

     
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Valid Driving License
          </label>
          <input
            type="text"
            placeholder="Enter license number"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

       
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            International Passport ID
          </label>
          <input
            type="text"
            placeholder="Enter passport ID"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md focus:ring-2 outline-none   focus:ring-[#C9A36A]"
          />
        </div>

       
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Gender
          </label>
          <select className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]">
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="Enter phone number"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        
        <div className="">
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Date of Birth
          </label>
          <input
            type="date"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2  rounded-md focus:ring-2 outline-none  focus:ring-[#C9A36A]"
          />
        </div>

       
        <div className="justify-center md:justify-start md:col-span-2 flex  gap-5 md:gap-10 mt-6">
          <button
            type="submit"
            className="w-[127px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            Save
          </button>
          <button
            type="button"
            className="w-[127px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] border rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold  hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
     
  
      </form>
		</section>
		
		
    
  )
}

export default InputField
