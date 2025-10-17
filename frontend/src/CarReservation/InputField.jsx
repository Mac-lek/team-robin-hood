import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AutoChoiceModal from '../modals/AutoChoiceModal';

const InputField = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    driverLicenseNumber: '',
    gender: '',
    dateOfBirth: '',
  });
  const searchParams = new URLSearchParams(window.location.search);
  const isGuest = searchParams.get('guest') === 'true';

  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve the localUser data from localStorage
    const localUser = JSON.parse(localStorage.getItem('localUser'));

    // If localUser exists, autofill the form fields
    if (!isGuest && localUser) {
      setFormData({
        firstName: localUser.firstName || '',
        lastName: localUser.lastName || '',
        email: localUser.email || '',
        phoneNumber: localUser.phoneNumber || '',
        driverLicenseNumber: localUser.driverLicenseNumber || '',
        gender: localUser.gender || '',
        dateOfBirth: localUser.dateOfBirth || '',
      });
    }
  }, []);

  
	const carId = searchParams.get('id');

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
    console.log(formData); // For debugging purpose, you can handle the form data as needed.
	if (carId) {
		navigate(`/checkout?id=${carId}`);
	} else {
		navigate('/cars');
	}
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="pt-10 pb-40 md:pb-30">
      <div className="bg-[#e2e2e2] px-8 py-4 mb-15 rounded-lg text-center max-w-[60%] md:max-w-[40%] mx-auto">
        <h2 className="font-semibold text-2xl sm:text-3xl lg:text-4xl pb-2">Great choice !!!</h2>
        <p className="text-sm sm:text-base">Kindly fill in your details</p>
      </div>

      <div className="flex justify-center items-center mb-10 md:mb-14 bg-[#e2dede] font-medium rounded-sm w-[160px] h-[38px] md:w-[182px] md:h-[43px] p-[10px] mx-auto md:mx-0 md:ml-[10%]">
        <p className="text-[17px] justify-center items-center">When and Where</p>
      </div>

      {showModal && <AutoChoiceModal />}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 max-w-[80%] md:max-w-[80%] mx-auto md:mt-10">
        {/* First Name Input */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            First Name
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter your first name"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        {/* Last Name Input */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Last Name
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter your last name"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        {/* Email Input */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        {/* Phone Number Input */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        {/* Driver License Number Input */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Valid Driving License
          </label>
          <input
            type="text"
            name="driverLicenseNumber"
            value={formData.driverLicenseNumber}
            onChange={handleChange}
            placeholder="Enter license number"
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          />
        </div>

        {/* Gender Select */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#C9A36A]"
          >
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        {/* Date of Birth Input */}
        <div>
          <label className="block text-sm font-semibold text-[#344f1f] mb-2">
            Date of Birth
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="text-[#555] bg-[#c5c5c5] w-full px-4 py-2 rounded-md focus:ring-2 outline-none focus:ring-[#C9A36A]"
          />
        </div>

        {/* Submit and Cancel Buttons */}
        <div className="justify-center md:justify-start md:col-span-2 flex gap-5 md:gap-10 mt-6">
          <button
            type="submit"
            className="w-[127px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("/cars");
            }}
            className="w-[127px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] border rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

export default InputField;
