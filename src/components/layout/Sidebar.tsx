import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { 
  LayoutDashboard, 
  Wallet, 
  Tractor, 
  CloudRain, 
  TrendingUp,
  BrainCircuit,
  Warehouse,
  LogOut,
  ShoppingBag,
  Users,
  ShieldAlert,
  Truck,
  Database,
  BarChart4,
  MapPin,
  ClipboardList
} from 'lucide-react';

interface SidebarProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab = 'overview', setActiveTab }) => {
  const { user, logout } = useAuthStore();
  const role = user?.role;
  
  const handleNav = (tabId: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (setActiveTab) setActiveTab(tabId);
  };

  const getTabClass = (tabId: string) => {
    const isActive = activeTab === tabId;
    if (isActive) {
      return 'bg-emerald-600 text-white shadow-[0_4px_12px_rgba(5,150,105,0.25)] border-transparent';
    }
    return 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 border-transparent';
  };

  return (
    <aside className="w-72 fixed top-0 bottom-0 left-0 bg-white border-r border-slate-200 flex flex-col z-40 hidden md:flex transition-all duration-300">
      
      {/* Brand Logo Area */}
      <div className="h-20 flex items-center gap-3 px-8 border-b border-slate-100 mb-4 bg-white/50 backdrop-blur-md">
         <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <span className="text-2xl leading-none">🌿</span>
         </div>
         <div>
            <span className="font-black text-xl tracking-tighter text-slate-900 block leading-none">AgriConnect<span className="text-emerald-600">360</span></span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500/60 mt-1 block">Enterprise OS</span>
         </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-2 px-4 space-y-1 custom-scrollbar">
        
        {/* ROLE BASED GROUPS */}
        <div className="mb-6">
          <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-4">Command Core</p>
          
          <a href="#" onClick={(e) => handleNav('overview', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('overview')}`}>
            <LayoutDashboard className="w-5 h-5" /> 
            Operations Hub
          </a>

          {role === 'admin' ? (
            <>
              <a href="#" onClick={(e) => handleNav('users', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('users')}`}>
                <Users className="w-5 h-5" /> 
                User Governance
              </a>
              <a href="#" onClick={(e) => handleNav('security', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('security')}`}>
                <ShieldAlert className="w-5 h-5" /> 
                Security Logs
              </a>
              <a href="#" onClick={(e) => handleNav('stats', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('stats')}`}>
                <BarChart4 className="w-5 h-5" /> 
                Platform Stats
              </a>
              <a href="#" onClick={(e) => handleNav('database', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('database')}`}>
                <Database className="w-5 h-5" /> 
                System Records
              </a>
            </>
          ) : role === 'merchant' ? (
            <>
              <a href="#" onClick={(e) => handleNav('market', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('market')}`}>
                <ShoppingBag className="w-5 h-5" /> 
                Marketplace Browse
              </a>
              <a href="#" onClick={(e) => handleNav('demands', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('demands')}`}>
                <ClipboardList className="w-5 h-5" /> 
                Active Demands
              </a>
              <a href="#" onClick={(e) => handleNav('logistics', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('logistics')}`}>
                <Truck className="w-5 h-5" /> 
                Global Logistics
              </a>
              <a href="#" onClick={(e) => handleNav('wallets', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('wallets')}`}>
                <Wallet className="w-5 h-5" /> 
                Financial Ledger
              </a>
            </>
          ) : (
            <>
              <a href="#" onClick={(e) => handleNav('topography', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('topography')}`}>
                <MapPin className="w-5 h-5" /> 
                My Crop Listings
              </a>
              <a href="#" onClick={(e) => handleNav('market', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('market')}`}>
                <TrendingUp className="w-5 h-5" /> 
                Market Trends
              </a>
              <a href="#" onClick={(e) => handleNav('weather', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('weather')}`}>
                <CloudRain className="w-5 h-5" /> 
                Climate Modeling
              </a>
              <a href="#" onClick={(e) => handleNav('machinery', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('machinery')}`}>
                <Tractor className="w-5 h-5" /> 
                IoT Machinery
              </a>
            </>
          )}
        </div>

        <div className="mb-6">
          <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-4">Enterprise Assets</p>
          <a href="#" onClick={(e) => handleNav('ai', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('ai')}`}>
            <BrainCircuit className="w-5 h-5" /> 
            AI Intelligence
          </a>
          <a href="#" onClick={(e) => handleNav('storage', e)} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${getTabClass('storage')}`}>
            <Warehouse className="w-5 h-5" /> 
            Storage Nodes
          </a>
        </div>
        
      </div>

      {/* Bottom Area */}
      <div className="p-6 border-t border-slate-100 bg-slate-50/50">
        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all text-slate-500 hover:text-red-600 hover:bg-red-50 mb-4">
          <LogOut className="w-5 h-5" /> 
          Logout Session
        </button>
        
        <div className="flex items-center gap-4 p-3 bg-white rounded-2xl border border-slate-200 shadow-sm border-b-4 border-b-emerald-600">
           <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-black uppercase border border-emerald-200 text-sm">
              {user?.name?.[0] || 'U'}
           </div>
           <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-slate-900 truncate">{user?.name || 'User Identity'}</p>
              <p className="text-[10px] text-emerald-600 uppercase tracking-widest font-black truncate">{user?.role || 'Guest Mode'}</p>
           </div>
        </div>
      </div>
    </aside>
  );
};
