import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { Bell, LogOut, ChevronRight, LayoutDashboard, Activity } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  
  return (
    <header className="sticky top-0 h-20 bg-white/70 backdrop-blur-2xl border-b border-slate-100 z-30 flex items-center justify-between px-10 shadow-[0_2px_15px_rgba(0,0,0,0.02)]">
      
      {/* Breadcrumbs Left */}
      <div className="flex items-center gap-3">
         <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-xl border border-emerald-100 text-[10px] font-black uppercase tracking-widest text-emerald-600 shadow-sm">
            <LayoutDashboard className="w-3.5 h-3.5" />
            System Hub
         </div>
         <ChevronRight className="w-4 h-4 text-slate-300 hidden sm:block" />
         <span className="text-sm font-black text-slate-900 tracking-tight capitalize">{user?.role || 'User'} Command Portal</span>
      </div>

      {/* Utilities Right */}
      <div className="flex items-center gap-8">
        
        {/* Network Status Indicator */}
        <div className="hidden lg:flex items-center gap-6 pr-6 border-r border-slate-100">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Node: Active</span>
           </div>
           <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Telemetry Sync: 100%</span>
           </div>
        </div>

        {/* Alerts Node */}
        <div className="flex items-center gap-3">
           <button className="relative w-11 h-11 rounded-2xl bg-white hover:bg-emerald-50 transition-all flex items-center justify-center border border-slate-200 shadow-sm hover:border-emerald-200 group">
             <Bell className="w-5.5 h-5.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
             <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white ring-2 ring-emerald-500/10 animate-bounce"></span>
           </button>
           
           <button 
             onClick={logout} 
             className="flex items-center gap-3 h-11 px-6 bg-slate-900 hover:bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-slate-900/10 transition-all hover:shadow-red-600/20 active:scale-95 text-xs uppercase tracking-widest group"
           >
             <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform" />
             <span>Terminate</span>
           </button>
        </div>

      </div>
    </header>
  );
};
