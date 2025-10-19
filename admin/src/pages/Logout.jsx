import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Logout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      await logout();
      navigate('/login', { replace: true });
    };

    performLogout();
  }, [logout, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4E9D8]">
      <div className="rounded-2xl bg-white px-6 py-5 text-center shadow-xl">
        <p className="text-[#0C3B2E]">Signing you out…</p>
      </div>
    </div>
  );
};

export default Logout;
