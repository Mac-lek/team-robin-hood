import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLayout } from './components/layout/AdminLayout';
import Dashboard from './pages/Dashboard';
import Reservation from './pages/Reservation';
import Fleet from './pages/Fleet';
import Payment from './pages/Payment';
import Report from './pages/Report';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Users from './pages/Users';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reservations" element={<Reservation />} />
          <Route path="/fleets" element={<Fleet />} />
          <Route path="/payments" element={<Payment />} />
          <Route path="/reports" element={<Report />} />
          <Route path="/users" element={<Users />} />
          <Route path="/logout" element={<Logout />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
