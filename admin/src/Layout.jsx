import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import AddCarModal from './modals/AddCar';
import { createCar } from './services/cars';

function Layout() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(null);

  const handleAddCar = async (payload) => {
    const car = await createCar(payload);
    setMessage(`Car "${car.make} ${car.model}" added successfully.`);
    setTimeout(() => setMessage(null), 4000);
  };

  return (
    <div className="bg-[#F4E9D8] min-h-screen flex flex-col">
      <div className="w-full max-w-[90%] mx-auto pt-8 flex-1 flex flex-col min-h-0">
        <Header
          onOpenSidebar={() => setOpenSidebar(true)}
          onAddCar={() => setIsOpen(true)}
          onCreateReservation={() => {}}
        />
        <div className="flex-1 py-4 flex gap-4 min-h-0 overflow-hidden">
          <Sidebar openSidebar={openSidebar} onClose={() => setOpenSidebar(false)} />
          <main className="relative flex-1 max-h-[calc(100vh-8rem)] overflow-auto bg-white rounded-3xl p-4 shadow-sm">
            {message && (
              <div className="absolute right-6 top-6 z-20 rounded-2xl border border-green-100 bg-green-50 px-4 py-3 text-sm font-medium text-green-700 shadow">
                {message}
              </div>
            )}
            <Outlet />
            <AddCarModal
              isOpen={isOpen}
              onClose={() => setIsOpen(false)}
              onSubmit={handleAddCar}
            />
          </main>
        </div>
      </div>
    </div>
  );
}

export default Layout;
