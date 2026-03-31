import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useMarketStore } from '../../store/marketStore';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { 
  ShoppingBag, Trash2, Search, ArrowRight, DollarSign, MapPin, 
  TrendingUp, Truck, Building2, ClipboardList,
  LineChart as LineChartIcon, Activity, Plus, ShieldCheck,
  Globe, Zap, BrainCircuit, History, Layers
} from 'lucide-react';

const marketPriceData = [
  { day: 'Mon', price: 120, volume: 450 }, { day: 'Tue', price: 132, volume: 520 }, { day: 'Wed', price: 101, volume: 380 }, 
  { day: 'Thu', price: 134, volume: 610 }, { day: 'Fri', price: 90, volume: 290 }, { day: 'Sat', price: 230, volume: 840 }, { day: 'Sun', price: 210, volume: 720 }
];

const distributionData = [
  { name: 'Cereals', value: 400, color: '#10b981' },
  { name: 'Legumes', value: 300, color: '#3b82f6' },
  { name: 'Vegetables', value: 300, color: '#f59e0b' },
  { name: 'Fruits', value: 200, color: '#ef4444' },
];

const highFidelityMockProducts = [
  { cropName: 'Premium Sonora Wheat', quantity: 12400, price: 42.50, location: 'Silo Node 4', status: 'Optimal', quality: 'Premium' },
  { cropName: 'Organic Soybean (B5)', quantity: 4500, price: 82.20, location: 'Cold Storage B', status: 'In Transit', quality: 'High' },
  { cropName: 'Hybrid Grain Cluster', quantity: 21000, price: 12.15, location: 'Main Hub-A', status: 'Harvesting', quality: 'Standard' },
  { cropName: 'Gold Kernel Corn', quantity: 8200, price: 28.50, location: 'Delta Node 3', status: 'Verified', quality: 'High' },
  { cropName: 'Amani Coffee Beans', quantity: 1200, price: 145.00, location: 'C-Locker Hub', status: 'Optimal', quality: 'Premium' },
  { cropName: 'Premium Basmati Rice', quantity: 18500, price: 34.20, location: 'East Hub 02', status: 'Verified', quality: 'Premium' },
  { cropName: 'Hofmann Organic Oats', quantity: 6200, price: 18.10, location: 'Silo Node-F', status: 'Optimal', quality: 'High' },
  { cropName: 'Potassium Soil Hub Listing', quantity: 14200, price: 2.50, location: 'Delta Node-B', status: 'Storage', quality: 'Standard' },
];

export const MerchantDashboard: React.FC<{ activeTab?: string }> = ({ activeTab = 'overview' }) => {
  const { products, demands, fetchProducts, fetchDemands, createDemand } = useMarketStore();
  const [showDemandModal, setShowDemandModal] = useState(false);
  const [newDemand, setNewDemand] = useState({ product: '', quantity: 0, budget: 0, location: '' });

  useEffect(() => {
    fetchProducts();
    fetchDemands();
  }, [activeTab]);

  const handleCreateDemand = async (e: React.FormEvent) => {
    e.preventDefault();
    await createDemand(newDemand);
    setShowDemandModal(false);
    fetchDemands();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'market':
        const displayProducts = (products.length > 0 ? products : []).concat(highFidelityMockProducts);
        return (
          <div className="space-y-8 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">Global Farmer Exchange</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Verified agricultural listings from global producers</p>
              </div>
              <div className="relative group w-80">
                 <input type="text" placeholder="Filter by crop identifier..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm pl-12" />
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {displayProducts.map((p, i) => (
                  <Card key={i} className="p-8 !bg-white border-0 shadow-lg ring-1 ring-slate-100 group hover:ring-emerald-200 transition-all border-b-4 border-b-transparent hover:border-b-emerald-600 hover:-translate-y-1">
                     <div className="flex justify-between items-start mb-8">
                        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                           <ShoppingBag className="w-7 h-7" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 shadow-sm">Verified Listing</span>
                     </div>
                     <h3 className="text-2xl font-black text-slate-900 mb-1 leading-none tracking-tighter">{p.cropName}</h3>
                     <div className="flex items-center gap-2 text-slate-400 font-bold text-sm mb-6 border-b border-slate-50 pb-4 uppercase tracking-widest"><MapPin className="w-3 h-3" /> {p.location}</div>
                     
                     <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Available Volume</span>
                           <span className="text-base font-black text-slate-900 tracking-tighter">{p.quantity} KG</span>
                        </div>
                        <div className="flex flex-col text-right">
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Unit Liquidity</span>
                           <span className="text-base font-black text-emerald-600 tracking-tighter">${p.price}/KG</span>
                        </div>
                     </div>
                     <button className="w-full py-4.5 bg-slate-900 hover:bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all hover:shadow-xl group active:scale-95">Initialize Purchase <ArrowRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" /></button>
                  </Card>
               ))}
            </div>
          </div>
        );

      case 'demands':
        const displayDemands = (demands.length > 0 ? demands : [
                 { product: 'Bulk Soybean Grade A', budget: 1420, quantity: 450, location: 'Chicago Hub-4', status: 'Active' },
                 { product: 'Organic Hybrid Corn', budget: 980, quantity: 1200, location: 'Berlin Node 2', status: 'Active' },
                 { product: 'Sonora Wheat Bulk', budget: 2150, quantity: 85, location: 'LA Facility', status: 'Active' },
                 { product: 'Potassium Enriched Oats', budget: 650, quantity: 240, location: 'Seattle Node', status: 'Active' },
                 { product: 'Millet Grain - Feed Grade', budget: 520, quantity: 800, location: 'NYC Hub', status: 'Active' },
                 { product: 'High-Moisture Barley', budget: 880, quantity: 45, location: 'Toronto Node', status: 'Active' }
               ]);
        return (
          <div className="space-y-8 animate-fade-in pb-20">
             <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter uppercase leading-none">Procurement Orders</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Managing active bids and global commodity volume requirements</p>
              </div>
              <Button onClick={() => setShowDemandModal(true)} className="bg-emerald-600 hover:bg-emerald-700 font-black px-8 py-3.5 rounded-2xl shadow-xl shadow-emerald-600/20 flex items-center gap-3 active:scale-95">
                 <ClipboardList className="w-5 h-5" /> Post Procurement Order
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {displayDemands.map((d, i) => (
                  <Card key={i} className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 flex flex-col justify-between overflow-hidden relative group hover:ring-emerald-200 transition-all border-l-4 border-l-emerald-600">
                     <div className="flex justify-between items-start relative z-10 mb-8">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Bid Node</p>
                           <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">{d.product}</h3>
                        </div>
                        <button className="text-slate-300 hover:text-red-500 transition-colors p-2"><Trash2 className="w-5 h-5" /></button>
                     </div>
                     <div className="space-y-4 mb-10 relative z-10">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                             <TrendingUp className="w-5 h-5 text-emerald-500" />
                           </div>
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Volume</p>
                              <p className="text-lg font-black text-slate-900">{d.quantity} Tonnes</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                             <DollarSign className="w-5 h-5 text-slate-900" />
                           </div>
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Budget</p>
                              <p className="text-lg font-black text-slate-900">${d.budget} / Tonne</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                             <MapPin className="w-5 h-5 text-blue-500" />
                           </div>
                           <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Delivery Node</p>
                              <p className="text-sm font-black text-slate-700">{d.location}</p>
                           </div>
                        </div>
                     </div>
                     <span className="w-full text-center text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 py-3 rounded-xl relative z-10 border border-emerald-100 shadow-sm">Pending Provider Acceptance</span>
                  </Card>
               ))}
            </div>
          </div>
        );

      case 'logistics':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-100 pb-10">
               <div className="max-w-2xl">
                  <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter uppercase leading-none">Fleet Status Hub</h2>
                  <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Central command for transit nodes, temperature telemetry, and global shipment ETAs.</p>
               </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100">
                  <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tighter"><Truck className="w-6 h-6 text-emerald-500" /> Operational Shipments</h3>
                  <div className="space-y-6">
                     {[
                        { id: 'TRX-142', driver: 'Alpha Transit', origin: 'California Hub', target: 'Berlin Storage', status: 'In Transit', progress: 65, eta: '2h 14m' },
                        { id: 'TRX-892', driver: 'Cargo Logistics', origin: 'Mexico Node 2', target: 'LA Warehouse', status: 'Loading', progress: 12, eta: '14h 05m' },
                        { id: 'TRX-551', driver: 'Global Express', origin: 'Seattle Hub', target: 'New York Facility', status: 'Arriving', progress: 94, eta: '12m' },
                        { id: 'TRX-012', driver: 'Nordic Freight', origin: 'Oslo Terminal', target: 'Stockholm Hub', status: 'Transit', progress: 42, eta: '1h 10m' },
                        { id: 'TRX-994', driver: 'Speedy Grains', origin: 'Texas Silo 4', target: 'Dallas Node', status: 'Arriving', progress: 98, eta: '2m' },
                     ].map((s, i) => (
                        <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 group hover:shadow-md transition-all">
                           <div className="flex justify-between items-start mb-4">
                              <div>
                                 <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter">{s.id} — {s.driver}</h4>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{s.origin} → {s.target}</p>
                              </div>
                              <div className="text-right">
                                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">{s.status}</span>
                                 <p className="text-[9px] font-black text-emerald-600 mt-1 uppercase tracking-widest font-mono">ETA: {s.eta}</p>
                              </div>
                           </div>
                           <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                              <div className="h-full bg-emerald-500 rounded-full group-hover:scale-x-105 transition-transform origin-left shadow-[0_0_8px_#10b981]" style={{ width: `${s.progress}%` }}></div>
                           </div>
                        </div>
                     ))}
                  </div>
               </Card>
               <Card className="p-8 !bg-slate-900 border-0 shadow-2xl relative flex flex-col justify-between group">
                  <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Logistics" className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-[20s]" />
                  <div className="relative z-10">
                     <h3 className="text-3xl font-black text-white mb-2 leading-none uppercase tracking-tighter">Logistics AI Optimizer</h3>
                     <p className="text-emerald-100/40 text-sm font-bold uppercase tracking-widest mb-12">Recalculating routing protocols for maximal efficiency</p>
                     <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem]">
                           <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-2">Fuel Economy</p>
                           <p className="text-3xl font-black text-white">+12.4%</p>
                        </div>
                        <div className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem]">
                           <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-2">Time Recovery</p>
                           <p className="text-3xl font-black text-white">-4h 12m</p>
                        </div>
                     </div>
                  </div>
                  <button className="w-full py-5 bg-emerald-600 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest mt-12 transition-all hover:bg-emerald-500 relative z-10 shadow-2xl shadow-emerald-950/40 active:scale-95">Apply Adaptive Routing Cycle</button>
               </Card>
            </div>
          </div>
        );

      case 'wallets':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
             <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Enterprise Ledger</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Encrypted transaction audit logs and global financial liquidity monitoring</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <Card className="p-8 bg-emerald-600 text-white border-0 shadow-emerald-500/10 shadow-xl border-b-4 border-b-emerald-800 group hover:-translate-y-1 transition-transform">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Allocated Liquidity</p>
                  <p className="text-4xl font-black tracking-tighter">$1.24M</p>
               </Card>
               <Card className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-blue-500 group hover:-translate-y-1 transition-transform">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 text-slate-400">Escrow Hold Node</p>
                  <p className="text-4xl font-black tracking-tighter text-slate-900">$240.5k</p>
               </Card>
               <Card className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-amber-500 group hover:-translate-y-1 transition-transform">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 text-slate-400">Daily Execution Volume</p>
                  <p className="text-4xl font-black tracking-tighter text-slate-900">$84.2k</p>
               </Card>
               <Card className="p-8 bg-slate-950 text-emerald-400 border-0 shadow-2xl border-b-4 border-b-emerald-900 group hover:-translate-y-1 transition-transform">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Active Multi-Sig Contracts</p>
                  <p className="text-4xl font-black tracking-tighter">14</p>
               </Card>
            </div>

            <Card className="!bg-white border-0 shadow-xl ring-1 ring-slate-100 overflow-hidden rounded-[2.5rem]">
               <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/20">
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><History className="w-6 h-6 text-slate-400" /> Transaction Registry</h3>
                  <button className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-white border border-emerald-100 px-4 py-2 rounded-xl shadow-sm hover:bg-emerald-50">Generate Audit Export</button>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-slate-50/50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                           <th className="px-8 py-5">Node identifier</th>
                           <th className="px-8 py-5">Commodity Hub</th>
                           <th className="px-8 py-5">Exchange Status</th>
                           <th className="px-8 py-5 text-right">Liquidity Value (USD)</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {[
                           { id: 'TX-9021', name: 'Premium Sonora Wheat', status: 'Completed', val: '4,200.00' },
                           { id: 'TX-4521', name: 'Soybean Bulk — Facility 4', status: 'Processing', val: '12,450.00' },
                           { id: 'TX-1002', name: 'Organic Hybrid Corn', status: 'Escrow', val: '1,920.50' },
                           { id: 'TX-3381', name: 'Grain Logistics Alpha', status: 'Completed', val: '840.00' },
                           { id: 'TX-2022', name: 'Barley Node - Stockholm', status: 'Completed', val: '1,120.00' },
                           { id: 'TX-1142', name: 'Potassium Soil Hub Listing', status: 'Escrow', val: '22,400.00' },
                           { id: 'TX-0092', name: 'Basmati Rice Clusters', status: 'Processing', val: '4,840.00' },
                        ].map((tx, i) => (
                           <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                              <td className="px-8 py-6 text-sm font-black text-slate-400 font-mono">#{tx.id}</td>
                              <td className="px-8 py-6 text-sm font-bold text-slate-900">{tx.name}</td>
                              <td className="px-8 py-6">
                                 <span className={`text-[9px] font-black px-2.5 py-1 uppercase rounded-lg tracking-[0.1em] border ${tx.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : tx.status === 'Escrow' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>{tx.status}</span>
                              </td>
                              <td className="px-8 py-6 text-right text-base font-black text-slate-900 tracking-tighter">${tx.val}</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </Card>
          </div>
        );

      case 'ai':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Command Intelligence</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Predictive market velocity and procurement risk modeling</p>
              </div>
              <div className="flex gap-4">
                 <button className="px-10 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all text-[10px] uppercase tracking-[0.2em]">Run Volatility Simulation</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-10 bg-slate-900 border-0 shadow-2xl relative overflow-hidden group border-b-8 border-b-blue-600 rounded-[3rem]">
                  <div className="absolute inset-0 bg-blue-600/5 backdrop-blur-3xl"></div>
                  <BrainCircuit className="w-16 h-16 text-blue-400 mb-10 relative z-10" />
                  <h3 className="text-3xl font-black text-white leading-none uppercase tracking-tighter mb-4 relative z-10">Neural Oracle Node</h3>
                  <div className="text-6xl font-black text-blue-400 tracking-tighter mb-4 relative z-10">99.8%</div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-12 relative z-10">Model confidence for April Q2 procurement target</p>
                  <div className="space-y-4 relative z-10">
                     {[
                        { label: 'Market Sentiment', val: 'BULLISH', color: 'text-emerald-400' },
                        { label: 'Stockholm Logistics Drift', val: 'OPTIMAL (4ms)', color: 'text-blue-300' },
                        { label: 'Consolidated Risk Index', val: 'MINIMAL (0.12)', color: 'text-emerald-500' },
                     ].map((t, i) => (
                        <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                           <span className="text-[10px] font-black text-white uppercase tracking-widest">{t.label}</span>
                           <span className={`text-[10px] font-black uppercase ${t.color}`}>{t.val}</span>
                        </div>
                     ))}
                  </div>
               </Card>

               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-8 border-t-emerald-600 rounded-[3rem]">
                  <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tighter"><ShieldCheck className="w-8 h-8 text-emerald-500" /> Supplier Trust Matrix</h3>
                  <div className="space-y-6">
                     {[
                        { provider: 'Central Valley Grains', score: '9.8', risk: 'Minimum', count: 1422 },
                        { provider: 'Nordic Harvest Corp', score: '8.4', risk: 'Low', count: 884 },
                        { provider: 'Delta Supply Hub', score: '9.9', risk: 'Optimal', count: 2045 },
                        { provider: 'Stockholm Agri-Nodes', score: '9.2', risk: 'Low', count: 112 },
                        { provider: 'Terraform Systems', score: '7.8', risk: 'Stable', count: 422 },
                     ].map((s, i) => (
                        <div key={i} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-[2rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-slate-400 border border-slate-100 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">{s.provider[0]}</div>
                              <div>
                                 <p className="text-sm font-black text-slate-900">{s.provider}</p>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{s.count} Transactions Verified</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-lg font-black text-slate-900 tracking-tighter">{s.score}/10</p>
                              <p className={`text-[8px] font-black uppercase tracking-tight ${parseFloat(s.score) > 9 ? 'text-emerald-500' : 'text-blue-500'}`}>{s.risk}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>
          </div>
        );

      case 'storage':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Regional Storage Nodes</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Strategic commodity reserves and physical facility cluster monitoring</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-8 border-t-blue-500 rounded-[3rem]">
                  <Building2 className="w-12 h-12 text-blue-500 mb-8" />
                  <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tighter leading-none">Allocated Network Capacity</h3>
                  <div className="text-6xl font-black text-slate-900 tracking-tighter mb-6 mt-4">42,000<span className="text-xl text-slate-300 ml-2">m³</span></div>
                  <div className="space-y-4 mt-12 pt-8 border-t border-slate-50">
                     <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <span>Cluster Utilization</span>
                        <span className="text-blue-600">72% Reserved</span>
                     </div>
                     <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                        <div className="h-full bg-blue-500 w-[72%] shadow-[0_0_15px_#3b82f6] group-hover:scale-x-105 transition-transform origin-left"></div>
                     </div>
                  </div>
               </Card>

               <Card className="lg:col-span-2 p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-8 border-t-emerald-600 rounded-[3rem]">
                  <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tighter leading-none"><Globe className="w-8 h-8 text-emerald-500" /> Operational Hub Registry</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {[
                        { node: 'EMEA-REPLICA-01', location: 'Frankfurt Hub', status: 'Optimal', util: '42%', color: 'emerald' },
                        { node: 'AMER-COLD-STORAGE', location: 'Chicago Facility', status: 'Crit-Load', util: '98%', color: 'red' },
                        { node: 'APAC-GRAIN-HUB', location: 'Singapore Node', status: 'Optimal', util: '15%', color: 'emerald' },
                        { node: 'AU-MEAT-LOCKER', location: 'Sydney Node 4', status: 'Stable', util: '64%', color: 'blue' },
                        { node: 'SCAN-GRAIN-SILO', location: 'Stockholm Hub', status: 'Optimal', util: '78%', color: 'emerald' },
                        { node: 'LATAM-RESERVE', location: 'Mendoza Node', status: 'Maintenance', util: '0%', color: 'slate' },
                     ].map((n, i) => (
                        <div key={i} className="flex justify-between items-center p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-slate-400 border border-slate-100 group-hover:bg-slate-900 group-hover:text-white transition-all text-xs">{n.node[0]+n.node[1]}</div>
                              <div>
                                 <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter">{n.node}</h4>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{n.location}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-base font-black text-slate-900 font-mono tracking-tighter">{n.util}</p>
                              <p className={`text-[9px] font-black uppercase tracking-tight text-${n.color}-500`}>{n.status}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>
          </div>
        );

      default: // OVERVIEW
        return (
          <div className="space-y-8 animate-fade-in pb-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 pb-10 border-b border-slate-100">
              <div>
                <h2 className="text-[3.2rem] font-black text-slate-900 mb-2 tracking-tighter leading-none flex items-center gap-6">
                  Merchant Ops
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 border border-emerald-500/10 px-5 py-2 rounded-full uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Enterprise Active
                  </span>
                </h2>
                <p className="text-xl text-slate-500 font-bold max-w-xl leading-relaxed">
                  Enterprise-grade command center for agricultural commodity procurement, strategic reserves, and supply chain execution.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8 md:mt-0">
                 <button className="px-8 py-4 bg-white border border-slate-200 text-slate-800 font-black rounded-2xl text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm active:scale-95">Download Audit</button>
                 <Button variant="primary" onClick={() => setShowDemandModal(true)} className="bg-emerald-600 hover:bg-emerald-700 font-black px-10 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95">Post Procurement Demands</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-8 border-b-emerald-600 transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 mb-8 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all"><ShoppingBag className="w-8 h-8" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Cycle Procurement Vol</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">$842.1k</div>
               </Card>
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-8 border-b-blue-600 transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 mb-8 shadow-sm"><Truck className="w-8 h-8" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Transit Node Assets</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">12 <span className="text-base text-slate-400">Node</span></div>
               </Card>
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-8 border-b-amber-500 transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100 mb-8 shadow-sm"><ClipboardList className="w-8 h-8" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Open Demand Nodes</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">{demands.length || 6}</div>
               </Card>
               <Card className="!p-8 bg-slate-900 text-white border-0 shadow-2xl relative overflow-hidden group border-b-8 border-b-emerald-400">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="w-14 h-14 bg-white/10 text-white backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 mb-8 relative z-10"><Activity className="w-8 h-8" /></div>
                  <h4 className="text-white/40 text-[10px] font-black uppercase tracking-[0.25em] mb-2 relative z-10">Compliance Velocity</h4>
                  <div className="text-4xl font-black text-white tracking-tighter relative z-10">94.8%</div>
               </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100 rounded-[3rem]">
                  <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-100">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4 uppercase tracking-tighter"><LineChartIcon className="w-8 h-8 text-emerald-500" /> Global Price Index</h3>
                     <div className="text-right">
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full uppercase tracking-widest border border-emerald-100 shadow-sm font-mono">BULLISH TREND</span>
                     </div>
                  </div>
                  <div className="h-[350px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={marketPriceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} dy={15} />
                           <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} />
                           <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#0F172A', color: '#fff', fontSize: '12px' }} />
                           <Line type="monotone" dataKey="price" stroke="#10b981" strokeWidth={6} dot={{ r: 8, fill: '#10b981', strokeWidth: 4, stroke: '#fff' }} activeDot={{ r: 10, strokeWidth: 0 }} />
                           <Line type="monotone" dataKey="volume" stroke="#3b82f6" strokeWidth={3} strokeDasharray="5 5" dot={false} />
                        </LineChart>
                     </ResponsiveContainer>
                  </div>
               </Card>

               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100 flex flex-col justify-between rounded-[3rem]">
                  <div>
                     <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Liquidity Allocation</h3>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Capital distribution across global commodity clusters</p>
                     <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/2 h-[220px]">
                           <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                 <Pie data={distributionData} innerRadius={70} outerRadius={100} paddingAngle={8} dataKey="value">
                                    {distributionData.map((entry, index) => (
                                       <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                 </Pie>
                                 <Tooltip />
                              </PieChart>
                           </ResponsiveContainer>
                        </div>
                        <div className="w-full md:w-1/2 space-y-4">
                           {distributionData.map((d, i) => (
                              <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100 group hover:bg-white hover:shadow-lg transition-all">
                                 <div className="flex items-center gap-4">
                                    <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: d.color }}></div>
                                    <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{d.name} Hub</span>
                                 </div>
                                 <span className="text-sm font-black text-slate-900 font-mono tracking-tighter">{((d.value/1200)*100).toFixed(1)}%</span>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
                  <button className="w-full py-5 mt-10 bg-slate-900 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest transition-all hover:bg-slate-800 shadow-xl shadow-slate-900/20 active:scale-95">Review Global Fiscal Audit</button>
               </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10 mb-20 pb-10">
               <Card className="p-8 !bg-slate-950 border-0 shadow-2xl relative overflow-hidden group rounded-[3rem]">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform"></div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                     <div>
                        <div className="w-14 h-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center mb-8"><ShieldCheck className="w-8 h-8 text-emerald-400" /></div>
                        <h3 className="text-3xl font-black text-white mb-2 leading-none uppercase tracking-tighter">Security Node Z-9</h3>
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-10 leading-relaxed">All active procurement contracts are multi-sig verified and escrow-locked on the secure ledger network.</p>
                     </div>
                     <div className="space-y-4 pt-8 border-t border-white/5">
                        <div className="flex justify-between items-center text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">
                           <span>Network status</span>
                           <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Encrypted</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden shadow-inner">
                           <div className="h-full bg-emerald-500 w-full animate-pulse shadow-[0_0_15px_#10b981]"></div>
                        </div>
                     </div>
                  </div>
               </Card>

               <Card className="col-span-1 lg:col-span-2 p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100 rounded-[3rem]">
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4 uppercase tracking-tighter"><Layers className="w-8 h-8 text-blue-500" /> Supply Network Health</h3>
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100 shadow-sm">Active Links: 142</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {[
                        { node: 'EMEA-West Hub', latency: '4ms', load: 'Heavy (82%)', status: 'Optimal', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
                        { node: 'APAC-South Facility', latency: '12ms', load: 'Critical (98%)', status: 'Syncing', icon: Activity, color: 'text-red-500', bg: 'bg-red-50' },
                        { node: 'NA-Central Node 2', latency: '2ms', load: 'Low (12%)', status: 'Optimal', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-50' },
                        { node: 'Global Ledger Sync', latency: '0.1ms', load: 'Idle (4%)', status: 'Active', icon: BrainCircuit, color: 'text-emerald-500', bg: 'bg-emerald-50' }
                     ].map((n, i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group">
                           <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-2xl ${n.bg} flex items-center justify-center border border-white/50 shadow-sm ${n.color}`}>
                                 <n.icon className="w-6 h-6" />
                              </div>
                              <div>
                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{n.node}</p>
                                 <p className="text-xs font-black text-slate-900 tracking-tight">{n.load}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-100 shadow-sm">{n.status}</p>
                              <p className="text-[10px] font-black text-slate-400 font-mono tracking-widest">{n.latency}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="animate-fade-in h-full">
       {renderContent()}

       {showDemandModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-6">
             <Card className="max-w-md w-full !bg-white p-12 shadow-2xl relative animate-fade-in-up border-0 ring-1 ring-slate-100 rounded-[3.5rem]">
                <button onClick={() => setShowDemandModal(false)} className="absolute top-10 right-10 text-slate-400 hover:text-slate-900 transition-all bg-slate-50 p-2.5 rounded-full shadow-sm"><Plus className="w-6 h-6 rotate-45" /></button>
                <div className="mb-12">
                   <p className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.25em] mb-3">Broadcasting Protocol</p>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tighter leading-none">New Procurement Demand Node</h3>
                </div>
                <form onSubmit={handleCreateDemand} className="space-y-8">
                   <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3.5 ml-1">Commodity identifier</label>
                      <input value={newDemand.product} onChange={e => setNewDemand({...newDemand, product: e.target.value})} type="text" placeholder="e.g. Bulk Soybeans (Grade A)" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3.5 ml-1">Target Volume (T)</label>
                        <input value={newDemand.quantity} onChange={e => setNewDemand({...newDemand, quantity: Number(e.target.value)})} type="number" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3.5 ml-1">Cap Budget / T</label>
                        <input value={newDemand.budget} onChange={e => setNewDemand({...newDemand, budget: Number(e.target.value)})} type="number" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                      </div>
                   </div>
                   <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3.5 ml-1">Hub Location</label>
                      <div className="relative group">
                         <input value={newDemand.location} onChange={e => setNewDemand({...newDemand, location: e.target.value})} type="text" placeholder="Target Delivery Region" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm pl-16 uppercase tracking-[0.1em]" required />
                         <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                      </div>
                   </div>
                   <button type="submit" className="w-full py-5.5 bg-slate-900 border-2 border-slate-900 hover:bg-emerald-600 hover:border-emerald-600 text-white font-black rounded-[2rem] shadow-2xl transition-all hover:-translate-y-1 mt-6 text-xs uppercase tracking-[0.25em] active:scale-95 shadow-slate-900/20">Deploy Demand Node</button>
                </form>
             </Card>
          </div>
       )}
    </div>
  );
};
