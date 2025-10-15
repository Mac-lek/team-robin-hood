import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import AddCarModal from './modals/AddCar';
import { Outlet, useNavigate } from 'react-router-dom';
import { createCar, updateCar, deleteCar } from './services/cars';

function Layout() {
  const navigate = useNavigate();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [modalMode, setModalMode] = useState('create');
  const [editingCar, setEditingCar] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const showToast = (text, tone = 'success') => {
    setToast({ text, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const openCreateModal = () => {
    setModalMode('create');
    setEditingCar(null);
    setIsOpen(true);
  };

  const openEditModal = (car) => {
    setModalMode('edit');
    setEditingCar(car);
    setIsOpen(true);
  };

  const handleCarSubmit = async (payload) => {
    try {
      if (modalMode === 'create') {
        const car = await createCar(payload);
        showToast(`Car "${car.make} ${car.model}" created successfully.`);
        navigate('/fleet');
      } else if (editingCar) {
        const car = await updateCar(editingCar.id, payload);
        showToast(`Car "${car.make} ${car.model}" updated successfully.`);
      }
      setRefreshKey((key) => key + 1);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save car';
      showToast(message, 'error');
      throw error;
    }
  };

  const handleDeleteCar = async (car) => {
    try {
      await deleteCar(car.id);
      showToast(`Car "${car.make} ${car.model}" deleted.`);
      setRefreshKey((key) => key + 1);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete car';
      showToast(message, 'error');
      throw error;
    }
  };

  const outletContext = {
    refreshKey,
    onEditCar: openEditModal,
    onDeleteCar: handleDeleteCar,
    notify: showToast,
  };

  return (
    <div className="bg-[#F4E9D8] min-h-screen flex flex-col">
      <div className="w-full max-w-[90%] mx-auto pt-8 flex-1 flex flex-col min-h-0">
        <Header
          onOpenSidebar={() => setOpenSidebar(true)}
          onAddCar={openCreateModal}
          onCreateReservation={() => {}}
        />
        <div className="flex-1 py-4 flex gap-4 min-h-0 overflow-hidden">
          <Sidebar openSidebar={openSidebar} onClose={() => setOpenSidebar(false)} />
          <main className="relative flex-1 max-h-[calc(100vh-8rem)] overflow-auto bg-white rounded-3xl p-4 shadow-sm">
            {toast && (
              <div
                className={`absolute right-6 top-6 z-20 rounded-2xl px-4 py-3 text-sm font-medium shadow ${
                  toast.tone === 'error'
                    ? 'border border-red-100 bg-red-50 text-red-700'
                    : 'border border-green-100 bg-green-50 text-green-700'
                }`}
              >
                {toast.text}
              </div>
            )}
            <Outlet context={outletContext} />
            <AddCarModal
              isOpen={isOpen}
              onClose={() => setIsOpen(false)}
              mode={modalMode}
              initialCar={editingCar}
              onSubmit={handleCarSubmit}
              onError={(message) => showToast(message, 'error')}
            />
          </main>
        </div>
      </div>
    </div>
  );
}

export default Layout;
