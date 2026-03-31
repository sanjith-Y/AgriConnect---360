import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Navbar } from '../../components/layout/Navbar';
import { Sidebar } from '../../components/layout/Sidebar';
import { FarmerDashboard } from './FarmerDashboard';
import { MerchantDashboard } from './MerchantDashboard';
import { AdminDashboard } from './AdminDashboard';

export const DashboardLayout: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) return null;

  return (
    <div className="flex h-screen bg-[#FDFEFE] font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col md:ml-72 w-full h-full relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto w-full">
          <div className="p-8 max-w-[1600px] mx-auto animate-fade-in pb-24">
            {user.role === 'farmer' && <FarmerDashboard activeTab={activeTab} />}
            {user.role === 'merchant' && <MerchantDashboard activeTab={activeTab} />}
            {user.role === 'admin' && <AdminDashboard activeTab={activeTab} />}
          </div>
        </main>
      </div>
    </div>
  );
};
