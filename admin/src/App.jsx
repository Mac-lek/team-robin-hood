import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Signup from './pages/Signup';
import Signin from './pages/Signin';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import Reservation from './pages/Reservation';
import Fleet from './pages/Fleet';
import Payment from './pages/Payment';
import Report from './pages/Report';
import { useAdminSession } from './context/AdminSessionContext';

function RequireAdmin() {
  const { user, status, refresh } = useAdminSession();
  const [checking, setChecking] = useState(true);
  const hasCheckedRef = useRef(false);

  useEffect(() => {
    let isActive = true;
    const run = async () => {
      if (hasCheckedRef.current || status !== 'ready') {
        if (status === 'ready' && !hasCheckedRef.current) {
          hasCheckedRef.current = true;
          setChecking(false);
        }
        return;
      }
      hasCheckedRef.current = true;
      await refresh();
      if (isActive) {
        setChecking(false);
      }
    };
    run();
    return () => {
      isActive = false;
    };
  }, [refresh, status]);

  if (status === 'loading' || checking) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F4E9D8] text-[#0C3B2E] font-semibold">
        Verifying session…
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/signin" replace />;
  }
  return <Outlet />;
}

function RedirectIfAuthenticated() {
  const { user, status, refresh } = useAdminSession();
  const [checking, setChecking] = useState(true);
  const hasCheckedRef = useRef(false);

  useEffect(() => {
    let isActive = true;
    const run = async () => {
      if (hasCheckedRef.current || status !== 'ready') {
        if (status === 'ready' && !hasCheckedRef.current) {
          hasCheckedRef.current = true;
          setChecking(false);
        }
        return;
      }
      hasCheckedRef.current = true;
      await refresh();
      if (isActive) {
        setChecking(false);
      }
    };
    run();
    return () => {
      isActive = false;
    };
  }, [refresh, status]);

  if (status === 'loading' || checking) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F4E9D8] text-[#0C3B2E] font-semibold">
        Checking session…
      </div>
    );
  }
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

function App() {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route element={<RedirectIfAuthenticated />}>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
      </Route>

      {/* Protected App Layout */}
      <Route element={<RequireAdmin />}>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reservations" element={<Reservation />} />
          <Route path="/fleets" element={<Fleet />} />
          <Route path="/payments" element={<Payment />} />
          <Route path="/reports" element={<Report />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
