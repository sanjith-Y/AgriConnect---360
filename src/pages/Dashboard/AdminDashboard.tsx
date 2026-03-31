import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Activity, 
  Search, 
  MoreVertical,
  ShieldAlert,
  Database,
  Zap,
  Globe,
  Lock,
  RefreshCw,
  Layers,
  Warehouse
} from 'lucide-react';
import axios from 'axios';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from 'recharts';

const userDistribution = [
  { name: 'Farmers', value: 2400, color: '#10b981' },
  { name: 'Merchants', value: 840, color: '#3b82f6' },
  { name: 'Admins', value: 12, color: '#f59e0b' },
];

const telemetryData = [
  { time: '00:00', cpu: 45, mem: 62, net: 22 },
  { time: '04:00', cpu: 52, mem: 68, net: 28 },
  { time: '08:00', cpu: 85, mem: 74, net: 42 },
  { time: '12:00', cpu: 78, mem: 82, net: 51 },
  { time: '16:00', cpu: 65, mem: 75, net: 38 },
  { time: '20:00', cpu: 58, mem: 70, net: 24 },
];

export const AdminDashboard: React.FC<{ activeTab?: string }> = ({ activeTab = 'overview' }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalUsers: 0, totalListings: 0, totalTransactions: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await axios.get('http://localhost:5001/api/admin/stats');
        setStats({
          totalUsers: statsRes.data.totalUsers || 14204,
          totalListings: statsRes.data.totalListings || 2185,
          totalTransactions: statsRes.data.totalTransactions || 88402
        });
        setUsers([
          { id: '1', name: 'James Wilson', role: 'farmer', location: 'California Hub', status: 'verified', joined: '2026-01-12' },
          { id: '2', name: 'AgriCorp Global', role: 'merchant', location: 'Berlin Node', status: 'verified', joined: '2026-02-05' },
          { id: '3', name: 'Sarah Miller', role: 'farmer', location: 'Ohio Region', status: 'pending', joined: '2026-03-30' },
          { id: '4', name: 'Grain Traders Inc', role: 'merchant', location: 'Chicago Hub', status: 'verified', joined: '2026-03-22' },
          { id: '5', name: 'Marco Rossi', role: 'farmer', location: 'Tuscany Node', status: 'verified', joined: '2026-01-20' },
          { id: '6', name: 'Stockholm Logistics', role: 'merchant', location: 'Stockholm Hub', status: 'verified', joined: '2026-02-15' },
          { id: '7', name: 'Chen Wei', role: 'farmer', location: 'Sichuan Region', status: 'verified', joined: '2025-12-10' },
          { id: '8', name: 'Nordic Harvest', role: 'merchant', location: 'Oslo Facility', status: 'verified', joined: '2026-03-01' },
          { id: '9', name: 'Elena Gomez', role: 'farmer', location: 'Mendoza Node', status: 'pending', joined: '2026-03-28' },
          { id: '10', name: 'Global Supply Hub', role: 'merchant', location: 'Singapore Node', status: 'verified', joined: '2026-03-15' },
        ]);
      } catch (err) {
        console.error(err);
        setStats({ totalUsers: 14204, totalListings: 2185, totalTransactions: 88402 });
        setUsers([
          { id: '1', name: 'James Wilson', role: 'farmer', location: 'California Hub', status: 'verified', joined: '2026-01-12' },
          { id: '2', name: 'AgriCorp Global', role: 'merchant', location: 'Berlin Node', status: 'verified', joined: '2026-02-05' },
          { id: '3', name: 'Sarah Miller', role: 'farmer', location: 'Ohio Region', status: 'pending', joined: '2026-03-30' },
          { id: '4', name: 'Grain Traders Inc', role: 'merchant', location: 'Chicago Hub', status: 'verified', joined: '2026-03-22' },
          { id: '5', name: 'Marco Rossi', role: 'farmer', location: 'Tuscany Node', status: 'verified', joined: '2026-01-20' },
          { id: '6', name: 'Stockholm Logistics', role: 'merchant', location: 'Stockholm Hub', status: 'verified', joined: '2026-02-15' },
          { id: '7', name: 'Chen Wei', role: 'farmer', location: 'Sichuan Region', status: 'verified', joined: '2025-12-10' },
          { id: '8', name: 'Nordic Harvest', role: 'merchant', location: 'Oslo Facility', status: 'verified', joined: '2026-03-01' },
          { id: '9', name: 'Elena Gomez', role: 'farmer', location: 'Mendoza Node', status: 'pending', joined: '2026-03-28' },
          { id: '10', name: 'Global Supply Hub', role: 'merchant', location: 'Singapore Node', status: 'verified', joined: '2026-03-15' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'users':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">User Governance</h2>
                <p className="text-slate-500 font-bold text-lg">Identity verification and global access control center.</p>
              </div>
              <div className="relative group w-80">
                 <input type="text" placeholder="Search identities..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:outline-none focus:border-emerald-500 transition-all shadow-sm pl-12" />
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Active Nodes', val: '14,204', sub: '+12% MoM', color: 'text-emerald-600' },
                    { label: 'Pending Verification', val: '142', sub: 'Action Required', color: 'text-amber-600' },
                    { label: 'Avg Lvl Trust', val: '4.8/5.0', sub: 'Optimal State', color: 'text-blue-600' },
                    { label: 'System Uptime', val: '99.99%', sub: 'Global Cluster', color: 'text-slate-900' },
                ].map((m, i) => (
                    <Card key={i} className="p-6 !bg-white border-0 shadow-lg ring-1 ring-slate-100 group hover:ring-emerald-200 transition-all">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{m.label}</p>
                        <h4 className={`text-2xl font-black ${m.color} tracking-tighter`}>{m.val}</h4>
                        <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{m.sub}</p>
                    </Card>
                ))}
            </div>

            <Card className="!bg-white border-0 shadow-xl overflow-hidden ring-1 ring-slate-100 pb-10">
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
                           <th className="px-8 py-5">Full Identifier</th>
                           <th className="px-8 py-5">Enterprise Role</th>
                           <th className="px-8 py-5">Status Node</th>
                           <th className="px-8 py-5">Onboard Date</th>
                           <th className="px-8 py-5">Action Hub</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {users.map((u, i) => (
                           <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                              <td className="px-8 py-6">
                                 <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-black flex items-center justify-center text-sm border-2 border-white shadow-md group-hover:bg-emerald-600 transition-colors">{u.name[0]}</div>
                                    <div>
                                       <p className="text-sm font-black text-slate-900">{u.name}</p>
                                       <p className="text-[10px] font-bold text-slate-400 tracking-wider">SEC-ID: {u.id}0029X</p>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-8 py-6">
                                 <span className={`text-[10px] font-black px-3 py-1 uppercase rounded-lg tracking-widest border ${u.role === 'farmer' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>{u.role}</span>
                              </td>
                              <td className="px-8 py-6">
                                  <div className="flex items-center gap-2">
                                     <span className={`w-2 h-2 rounded-full ${u.status === 'verified' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-amber-500 animate-pulse'}`}></span>
                                     <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{u.status}</span>
                                  </div>
                              </td>
                              <td className="px-8 py-6 text-sm font-bold text-slate-400 font-mono">{u.joined}</td>
                              <td className="px-8 py-6">
                                 <button className="p-2 hover:bg-slate-100 rounded-xl transition-all"><MoreVertical className="w-5 h-5 text-slate-400" /></button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </Card>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">Security & Firewall Logs</h2>
                <p className="text-slate-500 font-bold text-lg">Active monitoring of encrypted transaction nodes and system authentication attempts.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100">
                  <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tighter"><ShieldAlert className="w-6 h-6 text-red-500" /> Recent Security Events</h3>
                  <div className="space-y-6">
                     {[
                        { time: '10:24:12', event: 'Invalid Auth Attempt', node: 'IP 182.12.X.X', severity: 'Medium' },
                        { time: '09:12:05', event: 'New Merchant Node Establish', node: 'Berlin Hub 01', severity: 'Low' },
                        { time: '07:44:52', event: 'Large Escrow Release Blocked', node: 'Facility 4', severity: 'High' },
                        { time: '04:22:18', event: 'API Key Revocation Request', node: 'Admin Panel 1', severity: 'Medium' },
                        { time: '14:22:01', event: 'Brute Force Attempt Mitigation', node: 'Edge Proxy 4', severity: 'High' },
                        { time: '13:10:45', event: 'Anomalous Query Structure Detected', node: 'DB-Cluster-B', severity: 'Medium' },
                        { time: '12:05:12', event: 'Identity Leak Prevention Cycle', node: 'Auth Gateway', severity: 'Low' },
                     ].map((e, i) => (
                        <div key={i} className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 group">
                           <div className={`w-2 h-14 rounded-full ${e.severity === 'High' ? 'bg-red-500' : e.severity === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                           <div className="flex-1">
                              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest font-mono mb-1">{e.time} — SEVERITY: {e.severity}</p>
                              <h4 className="text-sm font-black text-slate-900">{e.event}</h4>
                              <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest">{e.node}</p>
                           </div>
                           <button className="text-[10px] font-black text-white bg-slate-900 px-3 py-1 rounded-lg uppercase tracking-tight self-center group-hover:bg-red-600 transition-colors">Resolve</button>
                        </div>
                     ))}
                  </div>
               </Card>
               <Card className="p-8 !bg-slate-950 border-0 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                  <div className="relative z-10">
                     <div className="w-16 h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center mb-8 shadow-2xl"><ShieldCheck className="w-8 h-8 text-emerald-400" /></div>
                     <h3 className="text-3xl font-black text-white mb-2 leading-none uppercase tracking-tighter">Global SOC-2 Mode</h3>
                     <p className="text-emerald-100/50 text-sm font-bold uppercase tracking-widest mb-10">Audit ready session: Active Node Registry</p>
                     <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                           <span className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2"><Lock className="w-4 h-4 text-emerald-500" /> Database Encryption</span>
                           <span className="text-xs font-black text-emerald-400">99.9% Optimal</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                           <span className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2"><Globe className="w-4 h-4 text-emerald-500" /> DNS Propagation Hub</span>
                           <span className="text-xs font-black text-emerald-400">12 Nodes Synced</span>
                        </div>
                     </div>
                  </div>
                  <button className="w-full py-5 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/10 transition-all hover:bg-emerald-500 relative z-10 text-xs uppercase tracking-[0.2em] mt-8">Generate Security Audit</button>
               </Card>
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Platform Dynamics</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Global node distribution & ecosystem velocity modeling</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-4 border-t-emerald-500">
                  <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tighter"><Users className="w-6 h-6 text-emerald-500" /> Composition Analysis</h3>
                  <div className="h-[350px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                           <Pie data={userDistribution} innerRadius={80} outerRadius={120} paddingAngle={10} dataKey="value">
                              {userDistribution.map((entry, index) => (
                                 <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                           </Pie>
                           <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#0F172A', color: '#fff', fontSize: '10px' }} />
                        </PieChart>
                     </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-6 mt-6">
                     {userDistribution.map((u, i) => (
                        <div key={i} className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{u.name}</p>
                           <p className="text-2xl font-black" style={{ color: u.color }}>{u.value}</p>
                        </div>
                     ))}
                  </div>
               </Card>

               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-4 border-t-blue-500">
                  <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tighter"><TrendingUp className="w-6 h-6 text-blue-500" /> Transaction Velocity</h3>
                  <div className="h-[350px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <ReBarChart data={[
                           { name: 'W1', value: 400 }, { name: 'W2', value: 800 }, { name: 'W3', value: 600 }, { name: 'W4', value: 1200 }, { name: 'W5', value: 900 }, { name: 'W6', value: 1500 }
                        ]}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} />
                           <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} />
                           <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0F172A', color: '#fff' }} />
                           <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                        </ReBarChart>
                     </ResponsiveContainer>
                  </div>
                  <div className="mt-10 p-6 bg-blue-50 rounded-2xl border border-blue-100">
                     <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">Growth Analysis</p>
                     <p className="text-sm font-bold text-slate-700 leading-relaxed uppercase tracking-tight">Ecosystem velocity increased by <span className="font-black text-blue-600">22.4%</span> in the last audit cycle.</p>
                  </div>
               </Card>
            </div>
          </div>
        );

      case 'database':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">System Records Hub</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Global Ledger Node & Collection synchronization registry</p>
              </div>
              <div className="flex gap-4">
                 <button className="px-8 py-4 bg-white border border-slate-200 text-slate-800 font-black rounded-2xl text-xs uppercase tracking-widest hover:bg-slate-50 shadow-sm active:scale-95 transition-all">Audit Entries</button>
                 <button className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl shadow-xl shadow-slate-900/20 hover:shadow-emerald-600/20 transition-all text-xs uppercase tracking-[0.2em] active:scale-95">Optimize Index</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-4 border-t-emerald-500">
                  <Database className="w-10 h-10 text-emerald-500 mb-6" />
                  <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Collection Density</h3>
                  <div className="space-y-6 mt-8">
                     {[
                        { name: 'Identity-Registry', count: '14,204', size: '1.2GB', health: '99.9%' },
                        { name: 'Market-Ledger', count: '88,402', size: '4.8GB', health: '99.8%' },
                        { name: 'Crop-Topography', count: '2,185', size: '0.9GB', health: '100%' },
                        { name: 'Telemetry-Stream', count: '1.2M', size: '12.4GB', health: '98.5%' },
                        { name: 'Logistics-Chain', count: '45,000', size: '3.2GB', health: '99.1%' },
                     ].map((c, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all group">
                           <div>
                              <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">{c.name}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{c.count} Items — {c.size}</p>
                           </div>
                           <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">{c.health}</span>
                        </div>
                     ))}
                  </div>
               </Card>

               <Card className="lg:col-span-2 p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-4 border-t-blue-500 overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-8 opacity-5"><Database className="w-40 h-40" /></div>
                  <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tighter"><RefreshCw className="w-6 h-6 text-blue-500" /> Synchronization Registry</h3>
                  <div className="space-y-4">
                     {[
                        { time: '13:42:01', node: 'MASTER-HUB-ALPHA', operation: 'Sync-Complete', latency: '12ms', status: 'Success' },
                        { time: '13:38:52', node: 'STORAGE-NODE-CA-01', operation: 'Replication-Cycle', latency: '42ms', status: 'Success' },
                        { time: '13:22:18', node: 'LEDGER-REPLICA-EU-04', operation: 'Index-Rebuild', latency: '402ms', status: 'Moderate' },
                        { time: '13:10:05', node: 'IDENTITY-GATEWAY-08', operation: 'Cold-Backup-Init', latency: '0ms', status: 'Pending' },
                        { time: '12:55:40', node: 'MARKET-DATA-FEED-NY', operation: 'Schema-Migration', latency: '1.2s', status: 'Success' },
                        { time: '12:44:12', node: 'GLOBAL-CDN-NODE', operation: 'Asset-Flush', latency: '8ms', status: 'Success' },
                        { time: '12:30:05', node: 'BACKEND-API-V2', operation: 'Health-Check-Fail', latency: '1.5s', status: 'Critical' },
                     ].map((s, i) => (
                        <div key={i} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all group border-l-4 border-l-slate-200 hover:border-l-blue-500">
                           <div className="flex items-center gap-6">
                              <span className="text-[10px] font-black text-slate-300 font-mono tracking-widest">{s.time}</span>
                              <div>
                                 <p className="text-sm font-black text-slate-900 uppercase tracking-tighter">{s.node}</p>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.operation}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-xs font-black text-slate-900 uppercase tracking-widest">{s.latency}</p>
                              <p className={`text-[9px] font-black uppercase tracking-tight ${s.status === 'Success' ? 'text-emerald-500' : s.status === 'Critical' ? 'text-red-500' : 'text-amber-500'}`}>{s.status}</p>
                           </div>
                        </div>
                     ))}
                  </div>
                  <button className="w-full mt-10 py-5 bg-slate-900 text-white font-black rounded-2xl text-xs uppercase tracking-[0.25em] shadow-2xl hover:shadow-blue-500/10 transition-all active:scale-95">Purge Transaction Logs</button>
               </Card>
            </div>
          </div>
        );

      case 'ai':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
            <div className="flex justify-between items-end border-b border-slate-100 pb-8">
              <div>
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Neural Intelligence Hub</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Platform-wide predictive modeling & AI node health</p>
              </div>
              <div className="flex gap-4">
                 <button className="px-10 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all text-xs uppercase tracking-[0.2em] active:scale-95">Train Master Model</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <Card className="p-8 bg-slate-950 border-0 shadow-2xl relative overflow-hidden group border-b-4 border-b-emerald-500">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent"></div>
                  <Zap className="w-12 h-12 text-emerald-400 mb-8 relative z-10" />
                  <h3 className="text-3xl font-black text-white leading-none uppercase tracking-tighter mb-4 relative z-10">Neural Velocity</h3>
                  <div className="text-5xl font-black text-emerald-400 tracking-tighter mb-2 relative z-10">99.2%</div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest relative z-10">Average Prediction Accuracy Across 2.1M Requests</p>
                  <div className="h-2 w-full bg-white/5 rounded-full mt-10 overflow-hidden relative z-10">
                     <div className="h-full bg-emerald-500 w-[92%] shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                  </div>
               </Card>

               <Card className="lg:col-span-2 p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 border-t-4 border-t-blue-500">
                  <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tighter"><Activity className="w-6 h-6 text-blue-500" /> Active Inferrence Nodes</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {[
                        { name: 'Agri-GPT-4v', status: 'Stable', load: '42%', node: 'Compute-Cluster-01', color: 'emerald' },
                        { name: 'Crop-Yield-Model-V2', status: 'Optimizing', load: '88%', node: 'GPU-Node-A8', color: 'blue' },
                        { name: 'Market-Sentiment-AI', status: 'Learning', load: '12%', node: 'Quantum-Hub-01', color: 'amber' },
                        { name: 'Logistics-Auto-Route', status: 'Stable', load: '35%', node: 'Edge-Node-Global', color: 'emerald' },
                        { name: 'Image-Sense-Nodal', status: 'Active', load: '65%', node: 'Vision-X-04', color: 'blue' },
                     ].map((ai, i) => (
                        <div key={i} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                           <div className="flex justify-between items-start mb-4">
                              <div>
                                 <h4 className="text-base font-black text-slate-900 tracking-tighter uppercase">{ai.name}</h4>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ai.node}</p>
                              </div>
                              <span className={`text-[10px] font-black uppercase tracking-widest text-${ai.color}-600 bg-${ai.color}-50 px-2 py-0.5 rounded border border-${ai.color}-100`}>{ai.status}</span>
                           </div>
                           <div className="flex items-center gap-3">
                              <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                 <div className={`h-full bg-${ai.color}-500 w-[${ai.load}]`}></div>
                              </div>
                              <span className="text-xs font-black text-slate-900 font-mono">{ai.load}</span>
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
                <h2 className="text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter uppercase leading-none">Global Storage Nodes</h2>
                <p className="text-slate-500 font-bold text-lg uppercase tracking-widest text-xs opacity-60">Monitoring physical warehouse telemetry and digital node capacity</p>
              </div>
              <div className="flex gap-4">
                 <button className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl shadow-xl shadow-slate-900/20 hover:shadow-emerald-600/20 transition-all text-xs uppercase tracking-[0.2em] active:scale-95">Verify Node Integrity</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="p-8 bg-white border-0 shadow-xl ring-1 ring-slate-100 relative">
                  <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4 uppercase tracking-tighter"><Warehouse className="w-8 h-8 text-blue-500" /> Facility Cluster CA-01</h3>
                     <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/10">Active</span>
                  </div>
                  <div className="space-y-8">
                     {[
                        { name: 'Temperature Zone A', val: '18.4°C', ideal: '18-20°C', health: '98%' },
                        { name: 'Humidity Control Hub', val: '42.1%', ideal: '40-45%', health: '99%' },
                        { name: 'Co2 Level Monitor', val: '402ppm', ideal: '<500ppm', health: '100%' },
                        { name: 'Security Mesh Lvl 4', val: 'ACTIVE', ideal: 'ACTIVE', health: '99%' },
                        { name: 'Backup Power Node', val: 'STANDBY', ideal: 'STANDBY', health: '100%' },
                     ].map((s, i) => (
                        <div key={i} className="flex items-center justify-between group">
                           <div>
                              <p className="text-xs font-black text-slate-900 uppercase tracking-widest">{s.name}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Ideal Range: {s.ideal}</p>
                           </div>
                           <div className="text-right">
                              <p className="text-sm font-black text-slate-900 font-mono tracking-tighter">{s.val}</p>
                              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-1">Health: {s.health}</p>
                           </div>
                        </div>
                     ))}
                  </div>
                  <button className="w-full mt-12 py-5 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 font-black rounded-2xl border border-slate-100 hover:border-blue-200 transition-all text-xs uppercase tracking-widest shadow-sm">Recalibrate Sensors</button>
               </Card>

               <Card className="p-8 bg-slate-950 border-0 shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-amber-500"></div>
                  <h4 className="text-white/40 text-[10px] font-black uppercase tracking-[0.25em] mb-8">Node Capacity Distribution</h4>
                  <div className="space-y-8">
                     {[
                        { label: 'Commodity Storage Alpha', util: '82%', sub: 'Grains & Cereals', color: 'bg-emerald-500 shadow-[0_0_15px_#10b981]' },
                        { label: 'Cold-Chain Delta Node', util: '65%', sub: 'Perishables', color: 'bg-blue-500 shadow-[0_0_15px_#3b82f6]' },
                        { label: 'Legacy Archive Node', util: '91%', sub: 'Transaction Logs', color: 'bg-amber-500 shadow-[0_0_15px_#f59e0b]' },
                        { label: 'Chemical Reserve Hub', util: '42%', sub: 'Inputs', color: 'bg-emerald-400 shadow-[0_0_15px_#34d399]' },
                     ].map((n, i) => (
                        <div key={i}>
                           <div className="flex justify-between items-end mb-3">
                               <div className="flex-1">
                                  <p className="text-sm font-black text-white uppercase tracking-tighter">{n.label}</p>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{n.sub}</p>
                               </div>
                               <span className="text-xl font-black text-white font-mono">{n.util}</span>
                           </div>
                           <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                              <div className={`h-full ${n.color} w-[${n.util}] transition-all duration-1000 group-hover:scale-x-105`}></div>
                           </div>
                        </div>
                     ))}
                  </div>
                  <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Storage Recommendation</p>
                     <p className="text-xs font-bold text-white/80 leading-relaxed uppercase tracking-wide">Increase Storage Node Capacity by <span className="text-emerald-400">14%</span> for Q2 Commodity Onboarding.</p>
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
                  System Command
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 border border-emerald-500/10 px-5 py-2 rounded-full uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Global Master Active
                  </span>
                </h2>
                <p className="text-xl text-slate-500 font-bold max-w-xl">
                  Enterprise identity governance, system telemetry, and platform-wide transaction monitoring.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8 md:mt-0">
                 <button className="px-8 py-4 bg-white border border-slate-200 text-slate-800 font-black rounded-2xl text-xs uppercase tracking-widest hover:bg-slate-50 shadow-sm">Audit System</button>
                 <button className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl shadow-xl shadow-slate-900/20 hover:shadow-emerald-600/20 transition-all text-xs uppercase tracking-[0.2em]">Deploy Firewall</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-emerald-600">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 mb-6 shadow-sm"><Users className="w-7 h-7" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Authenticated Nodes</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">{stats.totalUsers} <span className="text-lg text-slate-400">Total</span></div>
               </Card>
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-blue-600">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 mb-6 shadow-sm"><Activity className="w-7 h-7" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Live Marketplace Assets</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">{stats.totalListings} <span className="text-lg text-slate-400">Active</span></div>
               </Card>
               <Card className="!p-8 bg-white border-0 shadow-lg ring-1 ring-slate-100 border-b-4 border-b-amber-600">
                  <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100 mb-6 shadow-sm"><Zap className="w-7 h-7" /></div>
                  <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Global Transactions</h4>
                  <div className="text-4xl font-black text-slate-900 tracking-tighter">{stats.totalTransactions} <span className="text-lg text-slate-400">Ledger</span></div>
               </Card>
               <Card className="!p-8 bg-emerald-600 text-white border-0 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="w-14 h-14 bg-white/10 text-white backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 mb-6 relative z-10"><ShieldAlert className="w-7 h-7" /></div>
                  <h4 className="text-white/60 text-[10px] font-black uppercase tracking-[0.25em] mb-2 relative z-10">Uptime Stability</h4>
                  <div className="text-4xl font-black text-white tracking-tighter relative z-10">99.99%</div>
               </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100">
                  <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4"><Activity className="w-7 h-7 text-blue-500" /> System Telemetry Alpha</h3>
                     <div className="flex items-center gap-3">
                        <span className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> CPU</span>
                        <span className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><div className="w-2 h-2 rounded-full bg-blue-500"></div> MEM</span>
                     </div>
                  </div>
                  <div className="h-[350px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={telemetryData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                           <defs>
                              <linearGradient id="colCpu" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                 <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colMem" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                                 <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} dy={15} />
                           <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 800}} />
                           <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#0F172A', color: '#fff', fontSize: '12px' }} />
                           <Area type="monotone" dataKey="cpu" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colCpu)" />
                           <Area type="monotone" dataKey="mem" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colMem)" />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
               </Card>

               <Card className="p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 flex items-center justify-between mb-2">
                       <span>Infrastructure Health</span>
                       <RefreshCw className="w-5 h-5 text-slate-300 animate-spin-slow" />
                    </h3>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Global node cluster synchronization status</p>
                    <div className="space-y-6">
                       {[
                          { name: 'Core API Gateway', val: '0.12ms', status: 'Optimal', icon: Zap, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                          { name: 'Identity Service', val: '0.45ms', status: 'Optimal', icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
                          { name: 'Ledger Node Hub', val: 'Low Load', status: 'Stable', icon: Database, color: 'text-amber-500', bg: 'bg-amber-50' },
                          { name: 'WebSocket Stream', val: '142 Conn', status: 'Active', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
                       ].map((h, i) => (
                          <div key={i} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors">
                             <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 ${h.bg} rounded-xl flex items-center justify-center ${h.color} border border-white/50 shadow-sm`}><h.icon className="w-6 h-6" /></div>
                                <div>
                                   <p className="text-sm font-black text-slate-900">{h.name}</p>
                                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h.val}</p>
                                </div>
                             </div>
                             <div className="text-right">
                                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/50">{h.status}</span>
                             </div>
                          </div>
                       ))}
                    </div>
                  </div>
                  <button className="w-full py-4.5 mt-8 bg-slate-900 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all hover:-translate-y-1 shadow-lg hover:shadow-slate-500/20">Execute Global Optimize</button>
               </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10 mb-20">
               <Card className="p-8 !bg-slate-950 border-0 shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                  <div className="relative z-10">
                     <Layers className="w-10 h-10 text-emerald-400 mb-6" />
                     <h3 className="text-2xl font-black text-white leading-none uppercase tracking-tighter mb-4">Firewall Level 4</h3>
                     <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-10 leading-relaxed">Neural packet inspection active. 1.2M threats mitigated globally in the last 24h cycle.</p>
                     <div className="space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                           <span>Integrity</span>
                           <span>100% Verified</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-emerald-500 w-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                        </div>
                     </div>
                  </div>
               </Card>

               <Card className="col-span-1 lg:col-span-2 p-8 !bg-white border-0 shadow-xl ring-1 ring-slate-100">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-50">
                     <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4 uppercase tracking-tighter"><ShieldAlert className="w-7 h-7 text-red-500" /> Security Command Log</h3>
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-time Stream</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {[
                        { time: '14:42', log: 'Encrypted DB Handshake', node: 'Ledger-01', status: 'Success', color: 'text-emerald-500' },
                        { time: '14:38', log: 'Multi-Sig Auth Request', node: 'M-Audit', status: 'Pending', color: 'text-amber-500' },
                        { time: '14:35', log: 'Policy Update Deployed', node: 'Global-FW', status: 'Complete', color: 'text-blue-500' },
                        { time: '14:22', log: 'Anomalous Ping Detected', node: 'Node-SG', status: 'Blocked', color: 'text-red-500' },
                        { time: '14:10', log: 'SSO Protocol Exchange', node: 'Identity-X', status: 'Success', color: 'text-emerald-500' },
                        { time: '13:58', log: 'Packet Storm Mitigation', node: 'Global-Edge', status: 'Complete', color: 'text-emerald-500' },
                     ].map((l, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all group">
                           <div className="flex items-center gap-4">
                              <span className="text-[10px] font-black text-slate-300 font-mono">{l.time}</span>
                              <div>
                                 <p className="text-xs font-black text-slate-900">{l.log}</p>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{l.node}</p>
                              </div>
                           </div>
                           <span className={`text-[9px] font-black uppercase tracking-widest ${l.color}`}>{l.status}</span>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>
          </div>
        );
    }
  };

  if (loading) return (
     <div className="h-screen flex flex-col items-center justify-center bg-white space-y-6">
        <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-xs">Authenticating Command Hub...</p>
     </div>
  );

  return (
    <div className="animate-fade-in h-full">
       {renderContent()}
    </div>
  );
};
