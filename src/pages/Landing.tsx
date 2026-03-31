import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Cpu, Combine, LineChart as LineChartIcon, ArrowRight, Leaf, GlobeLock, Zap, Play, Star, Map, Users, BarChart } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const mockTelemetry = [
  { time: 'Week 1', val: 10 }, { time: 'Week 2', val: 25 }, { time: 'Week 3', val: 15 }, { time: 'Week 4', val: 40 }, { time: 'Week 5', val: 30 }, { time: 'Week 6', val: 60 }
];

interface LandingProps {
  onNavigateToAuth: (role: 'farmer' | 'merchant' | 'admin') => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigateToAuth }) => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-200">
      
      {/* --- PREMIUM NAVBAR (Light Mode) --- */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-50 shadow-sm transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 w-1/4">
             <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-[0_2px_10px_rgba(16,185,129,0.1)]">
                <span className="text-2xl leading-none">🌿</span>
             </div>
             <span className="font-extrabold text-2xl tracking-tight text-slate-900">AgriConnect<span className="text-emerald-500">360</span></span>
          </div>

          <div className="hidden md:flex items-center justify-center gap-10 font-bold text-sm tracking-wide text-slate-500 w-2/4">
            <a href="#why" className="hover:text-emerald-600 transition-colors">Why AgriConnect?</a>
            <a href="#uses" className="hover:text-emerald-600 transition-colors">Platform Uses</a>
            <a href="#auth" className="hover:text-emerald-600 transition-colors">Ecosystem</a>
          </div>

          <div className="flex items-center justify-end gap-4 w-1/4">
             {!isAuthenticated ? (
                <Button onClick={() => onNavigateToAuth('farmer')} variant="primary" glow className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20 font-bold border-0 px-6 flex items-center gap-2 group">
                   Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
             ) : (
                <Button onClick={() => onNavigateToAuth('farmer')} variant="primary" glow className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20 font-bold border-0 px-6 flex items-center gap-2 group">
                   Access Dashboard <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
             )}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION (Clean, Minimalist Light Mode) --- */}
      <section className="relative pt-32 pb-16 overflow-hidden">
         {/* Subtle beautiful mesh gradient */}
         <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-100/60 blur-[120px] rounded-full mix-blend-multiply pointer-events-none"></div>
         <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-50/60 blur-[100px] rounded-full mix-blend-multiply pointer-events-none"></div>

         <div className="max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-center">
            
            <div className="max-w-2xl pt-10">
               <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Next-Gen Agricultural Intelligence
               </div>
               
               <h1 className="text-[4rem] sm:text-[5rem] font-black leading-[1.05] tracking-tight mb-8">
                  The OS for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Global Farming.</span>
               </h1>
               
               <p className="text-xl text-slate-600 font-medium leading-relaxed mb-10 max-w-xl">
                  AgriConnect 360 is an enterprise-grade ecosystem. We unify fragmented supply chains, predictive AI modeling, and direct financial pipelines into a single pane of glass.
               </p>

               <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button onClick={() => onNavigateToAuth('farmer')} className="w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-2xl bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 group transition-colors">
                     Deploy Network <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-2xl border-2 border-emerald-100 text-emerald-700 hover:bg-emerald-50 flex items-center justify-center gap-2 group transition-all">
                     <Play className="w-5 h-5 fill-emerald-600 text-emerald-600" /> Watch Capabilities
                  </button>
               </div>
            </div>

            {/* Hero Visuals - Floating Data Cards over a pristine image */}
            <div className="relative h-[600px] w-full hidden lg:block perspective-1000">
               <div className="absolute inset-0 bg-emerald-50 rounded-[40px] transform rotate-3 scale-105 border border-emerald-100/50"></div>
               <div className="absolute inset-0 rounded-[40px] overflow-hidden border border-gray-200 shadow-2xl bg-white relative z-10 group">
                  <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Agriculture Technology" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[20s]" />
                  
                  {/* Floating Tech Badges */}
                  <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-white flex items-center gap-4 animate-fade-in-up">
                     <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                        <LineChartIcon className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Yield Prediction</p>
                        <p className="text-xl font-black text-slate-900">99.2% Accuracy</p>
                     </div>
                  </div>

                  <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-white flex items-center gap-4 animate-fade-in-up delay-200">
                     <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                        <GlobeLock className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Trade Nodes</p>
                        <p className="text-xl font-black text-slate-900">14,204 Connected</p>
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </section>


      {/* --- SECTION 1: WHY AGRICONNECT WAS CREATED --- */}
      <section id="why" className="py-24 bg-gray-50 border-y border-gray-200">
         <div className="max-w-[1400px] mx-auto px-6">
            
            <div className="text-center max-w-3xl mx-auto mb-20">
               <h2 className="text-emerald-600 font-bold uppercase tracking-widest mb-4">The Origin Protocol</h2>
               <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Why was this platform created?</h3>
               <p className="text-lg text-slate-600 font-medium leading-relaxed">
                  For centuries, global agriculture has been bottlenecked by fragmented data, predatory middlemen, and unpredictable environmental risks. We built AgriConnect 360 to eliminate inefficiencies, placing enterprise-grade intelligence directly into the hands of the producers.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
                     <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-4">Eradicating Middlemen</h4>
                  <p className="text-slate-600 font-medium leading-relaxed">
                     Traditional supply chains siphon up to 40% of commodity value before it reaches the market. We created a direct, peer-to-peer ecosystem where farmers and enterprise merchants transact with 0% opacity.
                  </p>
               </div>

               <div className="bg-white p-10 rounded-[2rem] border border-emerald-100 shadow-[0_15px_40px_-10px_rgba(16,185,129,0.1)] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden ring-2 ring-emerald-500/10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-[40px] translate-x-1/2 -translate-y-1/2"></div>
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100 relative z-10">
                     <Cpu className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-4 relative z-10">AI-Driven Defensibility</h4>
                  <p className="text-slate-600 font-medium leading-relaxed relative z-10">
                     Environmental volatility destroys yields. We integrated deep-learning algorithms to process weather, soil, and satellite data, predicting harvest risks before they materialize.
                  </p>
               </div>

               <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100">
                     <Combine className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-4">Hardware Fragmentation</h4>
                  <p className="text-slate-600 font-medium leading-relaxed">
                     Modern farms run on dozens of isolated IoT devices. We created a unified architectural layer that forces John Deere tractors, drone sensors, and irrigation systems to sync into one dashboard.
                  </p>
               </div>
            </div>

         </div>
      </section>


      {/* --- SECTION 2: USES OF THE PLATFORM --- */}
      <section id="uses" className="py-32 bg-white relative overflow-hidden">
         <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <div className="relative">
               {/* Massive feature graphic */}
               <div className="w-full aspect-square bg-[#060e0a] rounded-[3rem] p-10 relative shadow-2xl overflow-hidden border-8 border-gray-50">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/30 to-transparent"></div>
                  
                  {/* Mockup internal UI */}
                  <div className="w-full h-full bg-slate-900 rounded-2xl border border-slate-700/50 p-6 flex flex-col gap-4 relative z-10 shadow-2xl">
                     <div className="flex justify-between items-center pb-4 border-b border-slate-700">
                        <div className="flex gap-2">
                           <div className="w-3 h-3 rounded-full bg-red-500"></div>
                           <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                           <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                        </div>
                        <div className="text-emerald-400 font-mono text-xs font-bold">LIVE TELEMETRY</div>
                     </div>
                     <div className="grid grid-cols-2 gap-4 mt-2">
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                           <Zap className="w-5 h-5 text-amber-500 mb-2" />
                           <div className="text-slate-400 text-xs font-bold mb-1">NODE 01</div>
                           <div className="text-xl font-black text-white">ACTIVE</div>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                           <Leaf className="w-5 h-5 text-emerald-500 mb-2" />
                           <div className="text-slate-400 text-xs font-bold mb-1">SOIL MOISTURE</div>
                           <div className="text-xl font-black text-white">62.4%</div>
                        </div>
                     </div>
                     <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700 mt-2 p-4 flex flex-col relative overflow-hidden">
                        <div className="text-slate-400 text-xs font-bold mb-2 absolute top-4 left-4 z-10 flex flex-col gap-1">
                           <span className="text-emerald-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> REAL-TIME YIELD ESTIMATION (TONNES)</span>
                           <span className="text-slate-500 text-[10px] font-normal">Tracking biological output against AI modeled quotas</span>
                        </div>
                        <div className="absolute inset-0 pt-16 pb-4 px-4">
                           <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={mockTelemetry} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                 <defs>
                                   <linearGradient id="mockGrad" x1="0" y1="0" x2="0" y2="1">
                                     <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
                                     <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                   </linearGradient>
                                 </defs>
                                 <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10, fontWeight: 'bold'}} dy={5} />
                                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10, fontWeight: 'bold'}} />
                                 <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#10b981' }} />
                                 <Area type="monotone" dataKey="val" stroke="#34d399" strokeWidth={3} fillOpacity={1} fill="url(#mockGrad)" />
                              </AreaChart>
                           </ResponsiveContainer>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <div>
               <h2 className="text-emerald-600 font-bold uppercase tracking-widest mb-4">Core Utilities</h2>
               <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-10 tracking-tight">How is AgriConnect used?</h3>
               
               <div className="space-y-8">
                  
                  <div className="flex gap-6 group">
                     <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                        <span className="text-2xl font-black">1</span>
                     </div>
                     <div>
                        <h4 className="text-2xl font-bold text-slate-900 mb-2">Real-Time Commodity Trading</h4>
                        <p className="text-slate-600 font-medium leading-relaxed">
                           Merchants and Farmers interact directly on our global exchange. Use the platform to lock in futures contracts, track live volume pricing, and execute encrypted transactions to bypass localized pricing traps.
                        </p>
                     </div>
                  </div>

                  <div className="flex gap-6 group">
                     <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 text-emerald-600">
                        <span className="text-2xl font-black">2</span>
                     </div>
                     <div>
                        <h4 className="text-2xl font-bold text-slate-900 mb-2">Automating Agricultural Telemetry</h4>
                        <p className="text-slate-600 font-medium leading-relaxed">
                           Sync drones, soil sensors, and heavy machinery APIs natively into your dashboard. The platform aggregates live field data to automate irrigation systems and notify users of critical hardware failures.
                        </p>
                     </div>
                  </div>

                  <div className="flex gap-6 group">
                     <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 text-emerald-600">
                        <span className="text-2xl font-black">3</span>
                     </div>
                     <div>
                        <h4 className="text-2xl font-bold text-slate-900 mb-2">Yield Prediction & Financial Modeling</h4>
                        <p className="text-slate-600 font-medium leading-relaxed">
                           Stop guessing harvest outputs. AgriConnect uses neural networks to ingest historical tracking data and micro-climate patterns to generate brutally accurate Q1-Q4 revenue sheets and biological yield models.
                        </p>
                     </div>
                  </div>

               </div>
            </div>

         </div>
      </section>

      {/* --- SECTION 3: GLOBAL FOOTPRINT / LIVE STATS --- */}
      <section className="py-24 bg-emerald-950 text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
         <div className="max-w-[1400px] mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
               <div>
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
                     <Users className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div className="text-5xl font-black mb-2">50k+</div>
                  <div className="text-emerald-400 font-bold uppercase tracking-widest text-xs">Active Producers</div>
               </div>
               <div>
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
                     <Map className="w-8 h-8 text-blue-400" />
                  </div>
                  <div className="text-5xl font-black mb-2">120+</div>
                  <div className="text-blue-400 font-bold uppercase tracking-widest text-xs">Countries Reached</div>
               </div>
               <div>
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
                     <BarChart className="w-8 h-8 text-amber-400" />
                  </div>
                  <div className="text-5xl font-black mb-2">$8.2B</div>
                  <div className="text-amber-400 font-bold uppercase tracking-widest text-xs">Managed Transactions</div>
               </div>
               <div>
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
                     <GlobeLock className="w-8 h-8 text-purple-400" />
                  </div>
                  <div className="text-5xl font-black mb-2">99.9%</div>
                  <div className="text-purple-400 font-bold uppercase tracking-widest text-xs">Uptime SLA</div>
               </div>
            </div>
         </div>
      </section>

      {/* --- SECTION 4: TESTIMONIALS / TRUST --- */}
      <section className="py-32 bg-gray-50">
         <div className="max-w-[1400px] mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
               <h2 className="text-emerald-600 font-bold uppercase tracking-widest mb-4">Enterprise Feedback</h2>
               <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Voices from the Field</h3>
               <p className="text-lg text-slate-600 font-medium leading-relaxed">
                  Join thousands of market leaders who have scaled their operations using our unified intelligence layer.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                  {
                     name: "Marcus Thorne",
                     role: "Operations Director, AgriCore",
                     text: "AgriConnect 360 transformed our procurement cycle. We've seen a 22% reduction in logistics waste since integrating their AI prediction layer.",
                     img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  },
                  {
                     name: "Elena Rodriguez",
                     role: "Lead Agronomist, TerraForm Systems",
                     text: "The telemetry data integration is flawless. Being able to track soil moisture alongside market bids in one view is a game changer for our field teams.",
                     img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  },
                  {
                     name: "David Chen",
                     role: "CEO, Verdant Supply Chain",
                     text: "The most robust agricultural OS I've seen. The decentralized ledger provides a level of trust and transparency we couldn't find anywhere else.",
                     img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  }
               ].map((t, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-between">
                     <div>
                        <div className="flex gap-1 mb-6 text-amber-500">
                           <Star className="w-5 h-5 fill-amber-500" />
                           <Star className="w-5 h-5 fill-amber-500" />
                           <Star className="w-5 h-5 fill-amber-500" />
                           <Star className="w-5 h-5 fill-amber-500" />
                           <Star className="w-5 h-5 fill-amber-500" />
                        </div>
                        <p className="text-gray-600 font-medium leading-relaxed italic mb-8">"{t.text}"</p>
                     </div>
                     <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                        <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                           <h4 className="font-bold text-slate-900">{t.name}</h4>
                           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.role}</p>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- SECTION: ECOSYSTEM VISUALIZATION --- */}
      <section id="auth" className="py-24 bg-white relative overflow-hidden ring-1 ring-emerald-50/50">
         <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
               <h2 className="text-emerald-600 font-bold uppercase tracking-widest mb-4">The Connectivity Map</h2>
               <h3 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">A Borderless Ecosystem</h3>
               <div className="space-y-10">
                  <div className="flex items-start gap-6">
                     <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-lg">
                        <Cpu className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">Hardware Integration Layer</h4>
                        <p className="text-slate-600 font-medium">Direct API bridges for multi-brand machinery, sensors, and drone arrays. No middleware required.</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-6">
                     <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
                        <Zap className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">Neural Prediction Hub</h4>
                        <p className="text-slate-600 font-medium">Proprietary LLMs processing terabytes of biological and environmental logs to generate 99% accurate yield models.</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-6">
                     <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                        <Map className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">Omni-Market Gateway</h4>
                        <p className="text-slate-600 font-medium">Access global grain and produce markets without local geographical friction or pricing manipulation.</p>
                     </div>
                  </div>
               </div>
            </div>
            <div className="relative">
               <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-200 relative">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Tech Interaction" className="rounded-2xl shadow-xl w-full" />
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
                  
                  {/* Floating badge */}
                  <div className="absolute top-1/2 -translate-y-1/2 -right-6 lg:-right-12 bg-white p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white flex flex-col gap-4 animate-bounce-slow">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                           <ShieldCheck className="w-6 h-6" />
                        </div>
                        <span className="font-black text-slate-900">VERIFIED</span>
                     </div>
                     <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[85%]"></div>
                     </div>
                     <span className="text-[10px] font-black text-slate-400">DATA AUTHENTICITY</span>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* --- CTA FOOTER --- */}
      <section id="auth-cta" className="py-24 bg-slate-900 relative mt-20">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1592982537447-6f4165d21a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
         <div className="max-w-[800px] mx-auto text-center px-6 relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">Standardize your operations.</h2>
            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
               Access the Demo environments to interact with real-time enterprise architecture as a Farmer, Merchant, or System Administrator.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <button onClick={() => onNavigateToAuth('farmer')} className="w-full sm:w-auto px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-lg rounded-2xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] transition-all hover:-translate-y-1">
                  Authenticate Core
               </button>
            </div>
         </div>
      </section>

      {/* --- PROFESSIONAL ENTERPRISE FOOTER --- */}
      <footer className="bg-[#050b08] text-slate-400 py-16 px-6 relative z-10 border-t border-[#0a1610]">
         <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 mb-16">
            
            <div className="lg:col-span-2 pr-10">
               <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
                     <span className="text-xl leading-none">🌿</span>
                  </div>
                  <span className="font-extrabold text-xl tracking-tight text-white">AgriConnect<span className="text-emerald-500">360</span></span>
               </div>
               <p className="text-sm font-semibold leading-relaxed max-w-sm mb-8 text-slate-500">
                  The unified operating system for global agriculture. We provide predictive intelligence and direct supply chain execution for the world's most advanced farming platforms.
               </p>
               <div className="space-y-3 text-sm font-bold text-slate-400">
                  <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> System HQ: 100 Innovation Drive, San Francisco, CA</div>
                  <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Contact: enterprise@agriconnect.io</div>
                  <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Global Support: +1 (800) 555-0199</div>
               </div>
            </div>

            <div>
               <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Platform</h4>
               <ul className="space-y-4 text-sm font-semibold">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Yield Intelligence</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Global Exchange</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">IoT Node Sync</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Climate Modeling</a></li>
               </ul>
            </div>

            <div>
               <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Company</h4>
               <ul className="space-y-4 text-sm font-semibold">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                  <li>
                     <a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                        Careers <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded tracking-widest uppercase border border-emerald-500/30">Hiring</span>
                     </a>
                  </li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Enterprise Partners</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Investor Relations</a></li>
               </ul>
            </div>

            <div>
               <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Legal & Security</h4>
               <ul className="space-y-4 text-sm font-semibold">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">SOC-2 Compliance</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                  <li>
                     <a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                        System Status <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
                     </a>
                  </li>
               </ul>
            </div>
         </div>

         <div className="max-w-[1400px] mx-auto pt-8 border-t border-[#1a2d1f] flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-bold text-slate-600">
            <p>© 2026 AgriConnect 360 Inc. All operational rights reserved.</p>
            <div className="flex gap-6">
               <a href="#" className="hover:text-emerald-400 transition-colors">Twitter (X)</a>
               <a href="#" className="hover:text-emerald-400 transition-colors">LinkedIn</a>
               <a href="#" className="hover:text-emerald-400 transition-colors">GitHub Repository</a>
            </div>
         </div>
      </footer>
    </div>
  );
};
