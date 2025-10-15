import { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const InputField = ({ initialEmail = '', initialFullName = '', onRegistered }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showVerifyPassword, setShowVerifyPassword] = useState(false);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState(initialFullName);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('All fields are required.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    const [firstName = email.split('@')[0], ...rest] = fullName.trim().split(' ').filter(Boolean);
    onRegistered?.({
      id: Date.now(),
      email: email.trim(),
      firstName,
      lastName: rest.join(' '),
    });
  };

  return (
    <section className="mt-20 flex flex-col md:flex-row gap-6 md:gap-10 w-[90%] mx-auto md:h-auto">
      <div className="order-1 md:order-2 relative w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto">
        <img src="/image.png" alt="A car" loading="lazy" className="w-full h-full object-cover rounded-md" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 md:transform-none md:translate-x-0 md:bottom-auto md:top-3 md:left-3 text-[#3A3A3A] px-4 py-4 flex flex-col gap-2 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl sm:rounded-2xl w-[90%] sm:w-[70%] lg:w-[55%]">
          <h2 className="font-bold text-2xl sm:text-3xl lg:text-3xl text-center">Good to have you onboard</h2>
          <p className="text-sm sm:text-base text-center">Create an account with ease and be sure of comfort</p>
        </div>
      </div>

      <div className="order-2 md:order-1 w-full md:w-1/2 flex justify-center gap-2">
        <form onSubmit={handleSubmit} className="w-[90%] md:w-[100%] flex flex-col gap-6 md:gap-8 items-center">
          <div>
            <label htmlFor="fullName" className="block mb-3 font-semibold">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-[319px] h-[65px] lg:w-[580px] lg:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-3 font-semibold">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-[319px] h-[65px] lg:w-[580px] lg:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-3 font-semibold">Password</label>
            <div className="relative w-full">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="******"
                className="w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="verify" className="block mb-3 font-semibold">Verify Password</label>
            <div className="relative w-full">
              <input
                type={showVerifyPassword ? 'text' : 'password'}
                id="verify"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="******"
                className="w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
              />
              <span
                onClick={() => setShowVerifyPassword(!showVerifyPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              >
                {showVerifyPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            className="bg-[#C9A36A] text-white rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px]"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default InputField;
