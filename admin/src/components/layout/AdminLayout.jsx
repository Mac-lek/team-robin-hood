import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Header } from '../Header';
import { Sidebar } from '../Sidebar';
import AddCarModal from '../../modals/AddCar';
import { useAuth } from '../../contexts/AuthContext';
import { CarProvider, useCars } from '../../contexts/CarContext';

const AdminLayoutInner = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();
  const {
    openCreateModal,
    closeModal,
    submitCar,
    isModalOpen,
    modalMode,
    selectedCar,
    isLoadingSelectedCar,
  } = useCars();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const handleCreateReservation = () => {
    navigate('/reservations');
  };

  return (
    <div className='bg-[#F4E9D8] min-h-screen flex flex-col'>
      <div className='w-full max-w-[90%] mx-auto pt-8 flex-1 flex flex-col min-h-0'>
        <Header
          onOpenSidebar={() => setOpenSidebar(true)}
          onAddCar={openCreateModal}
          onCreateReservation={handleCreateReservation}
        />
        <div className="flex-1 py-4 flex gap-4 min-h-0 overflow-hidden">
          <Sidebar
            openSidebar={openSidebar}
            onClose={() => setOpenSidebar(false)}
            onLogout={handleLogout}
          />
          <main className="flex-1 max-h-[calc(100vh-8rem)] overflow-auto bg-white rounded-3xl p-4 shadow-sm">
            <Outlet />
          </main>
        </div>
      </div>
      <AddCarModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialCar={selectedCar}
        onClose={closeModal}
        onSubmit={submitCar}
        isLoading={isLoadingSelectedCar}
      />
    </div>
  );
};

export const AdminLayout = () => (
  <CarProvider>
    <AdminLayoutInner />
  </CarProvider>
);
