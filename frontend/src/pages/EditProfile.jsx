import { useRef, useState } from "react";
import { FaRegUser } from "react-icons/fa"
import { FaEdit } from "react-icons/fa"
import { SignupFooter } from "../SignUp/SignupFooter"


const EditProfile = () => {
  const [profileImage, setProfileImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleEditClick = () => {
    fileInputRef.current.click();
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if(file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  }

  const handleSubmit = (e) => {
      e.preventDefault();
  }
  return (
    <section>
      <div className="h-20 lg:h-28 flex items-center mx-auto max-w-[90%]">
      <img src="/logo1.png" alt="logo" className="h-8 w-auto md:10" />
      </div>
     
      <div className="relative bg-[#EAEAEA] p-[15px] md:p-3 h-fit w-fit flex mx-auto mt-10">
       { profileImage ? (
          <img
           src={profileImage}
           alt="Profile"
           className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full"
           />
       ) : (
        <FaRegUser className="text-7xl md:text-9xl"/>
       )}
       <FaEdit
       onClick={handleEditClick}
       className="absolute bottom-1 right-1"/>
       <input 
       type="file"
       accept="image/*"
       ref={fileInputRef}
       onChange={handleFileChange}
       className="hidden"
       />
         </div>

         <h3 className="ubuntu text-[#3a3a3a] text-2xl w-[60%] mx-auto mt-10 font-semibold">Edit Profile</h3>

         
		 <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 max-w-[80%] md:max-w-[80%] mx-auto'>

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

       
        <div className="justify-center md:col-span-2 flex  gap-5 md:gap-10 mt-6">
          <button
            type="submit"
            className="w-[337px] h-[40px] md:w-[857px]  p-[10px] text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            Save Changes
          </button>
        </div>
      </form>

      <SignupFooter />
    </section>
  )
}

export default EditProfile
