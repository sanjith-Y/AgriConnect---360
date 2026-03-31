import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useFarmerStore } from '../../store/farmerStore';
import { useMarketStore } from '../../store/marketStore';
import { 
  Plus,
  MapPin,
  Leaf,
  CloudRain,
  Wind,
  Droplet,
  Thermometer,
  TrendingUp,
  Tractor,
  Plane,
  BrainCircuit,
  Warehouse,
  Activity,
  History,
  Building2
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

const mockWeatherData = [
  { time: '06:00', temp: 18, rain: 0 }, { time: '09:00', temp: 22, rain: 5 }, { time: '12:00', temp: 26, rain: 2 }, { time: '15:00', temp: 28, rain: 0 }, { time: '18:00', temp: 24, rain: 10 }, { time: '21:00', temp: 20, rain: 15 }
];


export const FarmerDashboard: React.FC<{ activeTab?: string }> = ({ activeTab = 'overview' }) => {
  const { myProducts, fetchMyProducts, fetchMyOrders, createCropListing } = useFarmerStore();
  const { demands, fetchDemands } = useMarketStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCrop, setNewCrop] = useState({ cropName: '', quantity: 0, price: 0, location: '', quality: 'High' });

  useEffect(() => {
    fetchMyProducts();
    fetchMyOrders();
    fetchDemands();
  }, [activeTab]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createCropListing(newCrop);
    setShowAddModal(false);
    fetchMyProducts();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'topography':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">My Active Yields</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Real-time biological asset inventory & verified commodity nodes</p>
              </div>
              <Button onClick={() => setShowAddModal(true)} className="bg-emerald-600 hover:bg-emerald-700 font-bold px-8 py-3.5 rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center gap-3 active:scale-95 transition-all">
                <Plus className="w-5 h-5" /> Initialize New Listing
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
               {myProducts.concat([
                 { cropName: 'California Golden Almonds', quantity: 8200, price: 12.50, location: 'Orchard-7', status: 'Optimal', quality: 'High' },
                 { cropName: 'Vine-Ripened Roma Clusters', quantity: 1540, price: 4.20, location: 'Greenhouse-4', status: 'Harvesting', quality: 'Premium' },
                 { cropName: 'Standard Feed Corn (G2)', quantity: 45000, price: 0.85, location: 'Silo-12', status: 'Storage', quality: 'Standard' },
                 { cropName: 'High Protein Oats', quantity: 2400, price: 1.25, location: 'Main Silo', status: 'Optimal', quality: 'Premium' },
               ]).map((p, i) => (
                  <Card key={i} className="p-8 !bg-white border-0 shadow-lg ring-1 ring-slate-100 group hover:ring-emerald-200 transition-all border-b-4 border-b-transparent hover:border-b-emerald-600 hover:-translate-y-1">
                     <div className="flex justify-between items-start mb-8">
                        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                           <Leaf className="w-7 h-7" />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${p.status === 'Optimal' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>{p.status}</span>
                     </div>
                     <h3 className="text-2xl font-black text-slate-900 mb-1">{p.cropName}</h3>
                     <div className="flex items-center gap-2 text-slate-400 font-bold text-sm mb-6 pb-4 border-b border-slate-50 uppercase tracking-widest"><MapPin className="w-3 h-3" /> {p.location}</div>
                     
                     <div className="grid grid-cols-2 gap-4 mb-8">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Volume</p>
                           <p className="text-lg font-black text-slate-900">{p.quantity} KG</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Price/KG</p>
                           <p className="text-lg font-black text-emerald-600">${p.price}</p>
                        </div>
                     </div>
                     <button className="w-full py-4.5 bg-slate-900 hover:bg-emerald-600 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all">Audit Asset Logs</button>
                  </Card>
               ))}
            </div>
          </div>
        );

      case 'market':
        const mockDemands = demands.length > 0 ? demands : [
          { product: 'Bulk Soybean Grade A', budget: 1400, quantity: 45, location: 'Chicago Node 4' },
          { product: 'Premium Bread Flour Wheat', budget: 2200, quantity: 120, location: 'LA Facility 2' },
          { product: 'Organic Hybrid Grain', budget: 950, quantity: 15, location: 'Seattle Warehouse' },
          { product: 'Cereal Grade Barley', budget: 1100, quantity: 330, location: 'NYC Hub' },
          { product: 'Potassium Enriched Soil Hub', budget: 450, quantity: 200, location: 'Global Sync Node' }
        ];
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter uppercase leading-none">Global Demand Matrix</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Verified commercial buyers and real-time procurement leads</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockDemands.map((d, i) => (
                  <Card key={i} className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 group hover:ring-blue-100 transition-all border-l-4 border-l-blue-500">
                     <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2">Active Procurement Node</p>
                     <h3 className="text-2xl font-black text-slate-900 mb-6">{d.product}</h3>
                     <div className="space-y-4 mb-8">
                        <div className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[9px]">Target Quantity</span>
                           <span className="text-sm font-black text-slate-900">{d.quantity} Tonnes</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[9px]">Bid Budget</span>
                           <span className="text-sm font-black text-emerald-600">${d.budget} / T</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[9px]">Delivery Node</span>
                           <span className="text-sm font-black text-slate-900">{d.location}</span>
                        </div>
                     </div>
                     <button className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest transition-all hover:bg-blue-700 shadow-xl shadow-blue-500/10 active:scale-95">Initiate Supply Protocol</button>
                  </Card>
                ))}
            </div>
          </div>
        );

      case 'weather':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
             <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Yield Climate Modeling</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">High-fidelity environmental telemetry and atmospheric predictions</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
               {[
                  { label: 'Current Temp', val: '22.4°C', icon: Thermometer, color: 'text-amber-500', bg: 'bg-amber-50' },
                  { label: 'Precipitation', val: '12%', icon: CloudRain, color: 'text-blue-500', bg: 'bg-blue-50' },
                  { label: 'Wind Velocity', val: '14 Km/h', icon: Wind, color: 'text-slate-600', bg: 'bg-slate-50' },
                  { label: 'Soil Moisture', val: '62.1%', icon: Droplet, color: 'text-emerald-500', bg: 'bg-emerald-50' },
               ].map((w, i) => (
                  <Card key={i} className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 flex flex-col justify-between">
                     <div className={`w-12 h-12 ${w.bg} rounded-2xl flex items-center justify-center ${w.color} border border-white mb-6`}><w.icon className="w-6 h-6" /></div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{w.label}</p>
                     <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{w.val}</h4>
                  </Card>
               ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100">
                  <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tighter"><TrendingUp className="w-6 h-6 text-emerald-500" /> Temperature Gradient (24h)</h3>
                  <div className="h-[300px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mockWeatherData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                           <defs>
                              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                                 <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} dy={15} />
                           <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} />
                           <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#0F172A', color: '#fff', fontSize: '12px' }} />
                           <Area type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={4} fillOpacity={1} fill="url(#colorTemp)" />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
               </Card>

               <Card className="p-8 !bg-slate-950 border-0 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="relative z-10">
                     <h3 className="text-2xl font-black text-white mb-2 leading-none uppercase tracking-tighter">Atmospheric Analysis</h3>
                     <p className="text-blue-200/50 text-xs font-bold uppercase tracking-widest mb-10">Neural modeling for Q2 Harvest cycle</p>
                     <div className="space-y-6">
                        {[
                           { label: 'Soil Nitrogen (Avg)', val: '84.2%', color: 'bg-emerald-400' },
                           { label: 'GDD Accumulation', val: '1,402', sub: '+12% Target', color: 'bg-blue-400' },
                           { label: 'Risk Coefficient', val: 'LOW (0.12)', color: 'bg-emerald-500' },
                        ].map((s, i) => (
                           <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                              <div>
                                 <p className="text-[10px] font-black text-white uppercase tracking-widest">{s.label}</p>
                                 {s.sub && <p className="text-[9px] text-blue-300 font-bold uppercase mt-1 tracking-widest">{s.sub}</p>}
                              </div>
                              <span className="text-xl font-black text-white font-mono tracking-tighter">{s.val}</span>
                           </div>
                        ))}
                     </div>
                  </div>
                  <button className="w-full py-5 mt-10 bg-blue-600 text-white font-black rounded-2xl text-xs uppercase tracking-widest transition-all hover:bg-blue-500 relative z-10 shadow-xl shadow-blue-900/40">Generate Climate Audit</button>
               </Card>
            </div>
          </div>
        );

      case 'machinery':
        const machines = [
          { name: 'John Deere 8RX-410', status: 'Autonomous-Active', battery: 84, health: 'Optimal', icon: Tractor, color: 'text-emerald-500', load: '65%' },
          { name: 'Drone Array Sentinel-4', status: 'Aerial-Scan', battery: 12, health: 'Charging', icon: Plane, color: 'text-blue-500', load: '10%' },
          { name: 'Irrigation Node Grid-B', status: 'Optimal', battery: 100, health: 'Optimal', icon: Droplet, color: 'text-blue-400', load: '42%' },
          { name: 'Soil Sensor Node 12', status: 'Sleep-Mode', battery: 98, health: 'Optimal', icon: Activity, color: 'text-amber-500', load: '0%' },
          { name: 'Hybrid Harvester X9', status: 'Maintenance', battery: 45, health: 'Degraded', icon: Tractor, color: 'text-red-500', load: '4%' },
          { name: 'Climate Probe - West', status: 'Streaming', battery: 67, health: 'Optimal', icon: Activity, color: 'text-emerald-500', load: '22%' },
        ];
        return (
          <div className="space-y-10 animate-fade-in pb-20">
             <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">IoT Machinery Control</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Connected fleet telemetry and autonomous robotics management</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {machines.map((m, i) => (
                  <Card key={i} className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 hover:ring-emerald-200 transition-all border-b-4 border-b-slate-100 hover:border-b-emerald-600 group">
                    <div className="flex justify-between items-start mb-8">
                       <div className={`w-14 h-14 bg-slate-50 ${m.color} rounded-2xl flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform`}>
                          <m.icon className="w-8 h-8" />
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Battery Status</p>
                          <p className={`text-xl font-black ${m.battery < 20 ? 'text-red-500 animate-pulse' : 'text-slate-900'}`}>{m.battery}%</p>
                       </div>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 mb-1 tracking-tight">{m.name}</h4>
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-6">{m.status}</p>
                    
                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                           <span>Component Health</span>
                           <span className="text-slate-900">{m.health}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                           <div className={`h-full ${m.health === 'Optimal' ? 'bg-emerald-500' : m.health === 'Degraded' ? 'bg-red-500' : 'bg-amber-500'} transition-all`} style={{ width: m.health === 'Optimal' ? '100%' : m.health === 'Degraded' ? '24%' : '65%' }}></div>
                        </div>
                    </div>
                    <button className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-slate-900 bg-slate-50 hover:bg-slate-900 hover:text-white rounded-xl transition-all">Interface Control</button>
                  </Card>
               ))}
            </div>
          </div>
        );

      case 'ai':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Climate Intelligence</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Neural crop modeling and environmental predictive streams</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-4 border-t-emerald-600">
                  <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tighter"><BrainCircuit className="w-8 h-8 text-emerald-500" /> Optimal Harvest Window</h3>
                  <div className="space-y-8">
                     {[
                        { crop: 'Sonora Wheat Bulk', prob: 98, date: 'April 22 - April 28', status: 'High Yield Confirmed' },
                        { crop: 'Roma Tomato Clusters', prob: 72, date: 'May 04 - May 10', status: 'Monitor Humidity' },
                        { crop: 'Organic Soybeans', prob: 94, date: 'June 12 - June 20', status: 'Stable Growth' },
                        { crop: 'Feed Barley Node', prob: 88, date: 'April 15 - April 19', status: 'Immediate Priority' },
                     ].map((h, i) => (
                        <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-emerald-500 transition-all">
                           <div>
                              <p className="text-sm font-black text-slate-900 mb-1 uppercase tracking-tighter">{h.crop}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h.date}</p>
                           </div>
                           <div className="text-right">
                              <p className="text-lg font-black text-emerald-600">{h.prob}%</p>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{h.status}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </Card>
               <Card className="p-8 bg-slate-950 border-0 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                  <div className="relative z-10">
                     <h3 className="text-3xl font-black text-white mb-2 leading-none uppercase tracking-tighter">Master AI Oracle</h3>
                     <p className="text-emerald-100/50 text-sm font-bold uppercase tracking-widest mb-10">Cross-referencing satellite and moisture logs</p>
                     <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mb-8">
                        <p className="text-sm font-bold text-emerald-100/80 italic leading-relaxed">"Atmospheric stability index is trending 2.4% higher than seasonal norms. Recommend immediate acceleration of nitrogen-cycle additives for the Southeast Cluster."</p>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                           <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-2">Inference Latency</p>
                           <p className="text-xl font-black text-white">4ms</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                           <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-2">Model Confidence</p>
                           <p className="text-xl font-black text-white">99.8%</p>
                        </div>
                     </div>
                  </div>
                  <button className="w-full py-5 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-950/40 transition-all hover:bg-emerald-500 relative z-10 text-[10px] uppercase tracking-[0.25em] mt-10">Run Neural Simulation</button>
               </Card>
            </div>
          </div>
        );

      case 'storage':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Storage Node Audit</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Climate-controlled facility monitoring & biological reserve logs</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {[
                  { name: 'North Silo Cluster', capacity: 85, temp: '18.2°C', health: 'Optimal', icon: Warehouse, color: 'text-emerald-500' },
                  { name: 'Cold-Chain Locker B', capacity: 42, temp: '4.5°C', health: 'Alert', icon: Warehouse, color: 'text-amber-500' },
                  { name: 'Main Distribution Hub', capacity: 12, temp: '22.0°C', health: 'Optimal', icon: Building2, color: 'text-blue-500' },
               ].map((s, i) => (
                  <Card key={i} className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-t-4 border-t-slate-100 hover:border-t-emerald-600 transition-all group">
                     <div className="flex justify-between items-center mb-8">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-emerald-600 transition-colors"><Warehouse className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-300 font-mono">NODE-0{i+1}</span>
                     </div>
                     <h4 className="text-xl font-black text-slate-900 mb-2 leading-none uppercase tracking-tighter">{s.name}</h4>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-10">Current Vol: {s.capacity}% — {s.temp}</p>
                     
                     <div className="space-y-4">
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                           <div className={`h-full ${s.capacity > 80 ? 'bg-emerald-500' : 'bg-blue-500'} w-[${s.capacity}%]`}></div>
                        </div>
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                           <span>Available Space</span>
                           <span>{100 - s.capacity}%</span>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
          </div>
        );

      default: // OVERVIEW
        return (
          <div className="space-y-8 animate-fade-in pb-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 pb-10 border-b border-slate-100">
              <div>
                <h2 className="text-[3.2rem] font-black text-slate-900 mb-2 tracking-tighter leading-none flex items-center gap-6">
                  Farmer Ops
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 border border-emerald-500/10 px-5 py-2 rounded-full uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Field Ready
                  </span>
                </h2>
                <p className="text-xl text-slate-500 font-bold max-w-xl">
                  Central command for crop inventory, autonomous machinery, and climate intelligence modeling.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8 md:mt-0">
                 <button className="px-8 py-4 bg-white border border-slate-200 text-slate-800 font-black rounded-2xl text-xs uppercase tracking-widest hover:bg-slate-50 shadow-sm active:scale-95 transition-all">Export Logs</button>
                 <Button variant="primary" onClick={() => setShowAddModal(true)} className="bg-emerald-600 hover:bg-emerald-700 font-bold px-10 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">List New Yield</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-emerald-600">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 mb-6 shadow-sm"><Leaf className="w-7 h-7" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Active Harvest Nodes</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">{myProducts.length + 4}</div>
               </Card>
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-blue-600">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 mb-6 shadow-sm"><Activity className="w-7 h-7" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">System Performance</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">98%</div>
               </Card>
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-amber-600">
                  <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100 mb-6 shadow-sm"><TrendingUp className="w-7 h-7" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Lifetime Revenue</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">$14.2k</div>
               </Card>
               <Card className="!p-8 bg-slate-950 text-white border-0 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="w-14 h-14 bg-white/10 text-white backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 mb-6 relative z-10"><CloudRain className="w-7 h-7" /></div>
                  <h4 className="text-white/40 text-[10px] font-black uppercase tracking-[0.25em] mb-2 relative z-10">Local Conditions</h4>
                  <div className="text-4xl font-black text-white tracking-tighter relative z-10">22.4°C</div>
               </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100">
                  <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4"><Activity className="w-7 h-7 text-emerald-500" /> Real-time Asset Telemetry</h3>
                     <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/10">Synchronized</span>
                  </div>
                  <div className="h-[350px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mockWeatherData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                           <defs>
                              <linearGradient id="areaColor" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                 <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} dy={15} />
                           <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} />
                           <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#0F172A', color: '#fff', fontSize: '12px' }} />
                           <Area type="monotone" dataKey="temp" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#areaColor)" />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
               </Card>
               
               <Card className="p-0 !bg-white border-0 shadow-xl ring-1 ring-slate-100 overflow-hidden flex flex-col">
                  <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4"><History className="w-7 h-7 text-slate-400" /> Recent Activity Log</h3>
                     <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">View All Node Events</button>
                  </div>
                  <div className="flex-1 overflow-y-auto">
                     {[
                        { time: '14:22', event: 'New Listing Verified: Sonora Wheat', node: 'API-4', status: 'Success' },
                        { time: '13:58', log: 'Irrigation Hub Grid-B Activation', node: 'IoT-Hub', status: 'Active' },
                        { time: '12:44', event: 'Payment Received from Global Grain', node: 'Wallet-X', status: 'Completed' },
                        { time: '10:20', event: 'Climate Drift Detected (+1.2°C)', node: 'Station-01', status: 'Alert' },
                        { time: '09:12', event: 'Drone Array Sentinel-4 Return', node: 'Dock-01', status: 'Charging' },
                        { time: '08:05', event: 'Bid Received: California Almonds', node: 'Market-02', status: 'New' },
                        { time: '07:30', event: 'System Check Complete', node: 'Master-S', status: 'Optimal' },
                     ].map((l, i) => (
                        <div key={i} className="flex items-center justify-between p-6 border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                           <div className="flex items-center gap-4">
                              <span className="text-[10px] font-black text-slate-300 font-mono">{l.time}</span>
                              <p className="text-sm font-bold text-slate-900">{l.event || l.log}</p>
                           </div>
                           <span className={`text-[10px] font-black uppercase px-2 py-1 rounded ${l.status === 'Success' || l.status === 'Optimal' || l.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : l.status === 'Alert' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>{l.status}</span>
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

       {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-6">
             <Card className="max-w-md w-full !bg-white p-10 shadow-2xl relative animate-fade-in-up border-0 ring-1 ring-slate-100 rounded-[3rem]">
                <button onClick={() => setShowAddModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-all bg-slate-50 p-2.5 rounded-full"><Plus className="w-6 h-6 rotate-45" /></button>
                <div className="mb-10">
                   <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Inventory Registry</p>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Initialize Yield Listing</h3>
                   <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2 leading-relaxed">Submit your high-fidelity biological assets for market validation.</p>
                </div>
                <form onSubmit={handleCreate} className="space-y-6">
                   <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Commodity Identifier</label>
                      <input value={newCrop.cropName} onChange={e => setNewCrop({...newCrop, cropName: e.target.value})} type="text" placeholder="e.g. Sonora Premium Wheat" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Total Weight (KG)</label>
                        <input value={newCrop.quantity} onChange={e => setNewCrop({...newCrop, quantity: Number(e.target.value)})} type="number" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Target Price / KG</label>
                        <input value={newCrop.price} onChange={e => setNewCrop({...newCrop, price: Number(e.target.value)})} type="number" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                      </div>
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Production Hub</label>
                      <input value={newCrop.location} onChange={e => setNewCrop({...newCrop, location: e.target.value})} type="text" placeholder="e.g. Silo Node 4" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm" required />
                   </div>
                   <button type="submit" className="w-full py-5 bg-slate-900 border-2 border-slate-900 hover:bg-emerald-600 hover:border-emerald-600 text-white font-black rounded-2xl shadow-xl transition-all hover:-translate-y-1 mt-6 text-xs uppercase tracking-[0.25em]">Synchronize Listing Node</button>
                </form>
             </Card>
          </div>
       )}
    </div>
  );
};
