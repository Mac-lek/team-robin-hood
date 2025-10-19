import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LANDING_PAGE_URL = import.meta.env.VITE_LANDING_URL;

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const handleProfileClick = () => {
    navigate(isAuthenticated ? '/profile' : '/signin');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-white h-20 lg:h-28 flex items-center shadow-sm">
      <nav className="lg:bg-transparent bg-white items-center flex justify-between px-6 lg:px-0 w-full max-w-[90%] mx-auto">
        <a href={LANDING_PAGE_URL} className="inline-flex items-center gap-2">
          <img src="logo1.png" alt="Logo" className="h-8 w-auto md:10" />
        </a>

        <button
          type="button"
          onClick={handleProfileClick}
          className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-[#064F3B] font-semibold transition hover:border-[#064F3B]/20 hover:bg-[#064F3B]/5 focus:outline-none focus:ring-2 focus:ring-[#C9A36A]/40"
          aria-label={isAuthenticated ? 'Go to profile' : 'Sign in'}
        >
          <FaUserCircle className="text-2xl" />
          <span className="hidden sm:inline">
            {isAuthenticated ? user?.firstName || 'Profile' : 'Sign in'}
          </span>
        </button>
      </nav>
    </header>
  );
};

export default Header;
