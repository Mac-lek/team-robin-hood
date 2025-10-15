import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const SigninInput = ({ initialEmail = '', formData = {}, car, filters, onAuthenticated }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const forwardFormData = useMemo(
    () => ({
      ...formData,
      email,
    }),
    [formData, email]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }
    setError('');
    onAuthenticated?.({ email: email.trim(), password });
  };

  const forgot = () => {
    alert('Password reset flow will be implemented soon.');
  };

  return (
    <section>
      <div className="w-[90%] mx-auto">
        <div className="hidden md:flex gap-2 mt-10 mb-6 items-center">
          <h1 className="text-4xl font-bold">WELCOME BACK to</h1>
          <img src="/logo1.png" alt="logo" className="h-8 w-auto md:10" />
        </div>
        <h1 className="flex text-3xl md:hidden h-20 items-center w-[90%] font-bold mx-auto">WELCOME BACK</h1>
        <p className="flex text-[#696969] items-center w-[90%] mx-auto md:mx-0 mb-4 md:mb-2">
          Enter your email and password to continue
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-[90%] mx-auto md:h-[75vh]">
        <div className="order-1 md:order-2 w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto">
          <img src="/image.png" alt="A car" loading="lazy" className="w-full h-full object-cover rounded-md" />
        </div>

        <div className="order-2 md:order-1 w-full md:w-1/2 flex flex-col justify-center items-center">
          <form onSubmit={handleSubmit} className="w-[90%] md:w-[100%] flex flex-col gap-6 md:gap-8">
            <div>
              <label htmlFor="email" className="block mb-3 font-semibold">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-3 font-semibold">
                Password
              </label>
              <div className="relative w-full">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="******"
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </span>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-between">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="w-4 h-4 accent-[#c9a36a]" />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={forgot}
                className="bg-[#C9A36A] text-white px-2 py-1 rounded-[2px] font-medium transition-colors duration-300 hover:bg-[#b99757]"
              >
                Forgot password
              </button>
            </div>

            <button
              type="submit"
              className="bg-[#C9A36A] text-white py-2 rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-[70%] md:w-[90%] mx-auto"
            >
              Submit
            </button>
          </form>

          <div className="mt-3 flex flex-col gap-3 items-center w-[90%] md:w-[100%]">
            <span>Or</span>
            <button
              type="button"
              className="bg-white text-black py-2 border border-[#3a3a3a] hover:bg-gray-100 rounded-md font-semibold transition-colors duration-300 w-[70%] md:w-[90%] mx-auto"
            >
              Sign in with Google
            </button>
          </div>
          <Link
            to="/signup"
            state={{ car, filters, formData: forwardFormData }}
            className="text-[#696969] mt-2"
          >
            Don't have an account? Sign up for free
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SigninInput;
