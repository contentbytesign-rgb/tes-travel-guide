import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Music,
  History,
  Store,
  Heart,
  Map as MapIcon,
  Gamepad2,
  Award,
  ChevronLeft,
  CheckCircle2,
  Circle,
  Phone,
  Compass,
  Check,
  Copy
} from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [visitedItems, setVisitedItems] = useState({});
  const [copyStatus, setCopyStatus] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('tes_guide_visited');
    if (saved) setVisitedItems(JSON.parse(saved));
  }, []);

  const toggleVisited = (id) => {
    const newState = { ...visitedItems, [id]: !visitedItems[id] };
    setVisitedItems(newState);
    localStorage.setItem('tes_guide_visited', JSON.stringify(newState));
  };

  const handleCopySource = async () => {
    try {
      await navigator.clipboard.writeText(APP_SOURCE);
      setCopyStatus(true);
      setTimeout(() => setCopyStatus(false), 2000);
    } catch (err) {
      console.error('Unable to copy source', err);
    }
  };

  const categories = [
    { id: 'antiques', name: 'Antique & Thrift', icon: <History />, color: 'bg-amber-50' },
    { id: 'tech', name: 'Tech & Recycling', icon: <Cpu />, color: 'bg-blue-50' },
    { id: 'music', name: 'Music & Venues', icon: <Music />, color: 'bg-red-50' },
    { id: 'health', name: 'Health & Natural', icon: <Heart />, color: 'bg-emerald-50' },
    { id: 'landmarks', name: 'Landmarks & Museums', icon: <MapIcon />, color: 'bg-cyan-50' },
    { id: 'arcades', name: 'Arcades & Games', icon: <Gamepad2 />, color: 'bg-purple-50' },
    { id: 'vets', name: 'Veteran Perks', icon: <Award />, color: 'bg-green-50' },
    { id: 'discounts', name: 'Birthday / MyG', icon: <Store />, color: 'bg-orange-50' },
  ];

  const techData = [
    { id: 't1', name: "Randy's PC Service", area: "Cave Junction", tags: ["Repair", "Recycle"], desc: "By appointment only. Virus removal, upgrades, and secure recycling.", phone: "541-592-3468", map: "397 Kirkham Rd, Cave Junction, OR" },
    { id: 't2', name: "T C Computers", area: "Cave Junction", tags: ["Parts", "Sales"], desc: "Local source for custom systems and used components.", phone: "541-592-4638", map: "223 N Redwood Hwy, Cave Junction, OR" },
    { id: 't3', name: "Merlin Transfer", area: "Grants Pass", tags: ["E-Cycles"], desc: "Official Oregon E-Cycles drop-off. Call for large TVs/screens.", phone: "541-479-3371", map: "1749 Merlin Rd, Grants Pass, OR" },
    { id: 't4', name: "Goodwill GP", area: "Grants Pass", tags: ["Thrift", "E-Waste"], desc: "Takes PCs, monitors, and cables for recycling via Dell Reconnect.", phone: "541-479-6000", map: "346 NE Beacon Dr, Grants Pass, OR" }
  ];

  const antiqueData = [
    { id: 'a1', name: "Illinois Valley Thrift", area: "Cave Junction", tags: ["Core", "Bargain"], desc: "Rotating household goods, vintage kitchenware, and clothing.", phone: "541-592-3151", map: "315 S Redwood Hwy, Cave Junction, OR" },
    { id: 'a2', name: "Laurel Hill Antiques", area: "Cave Junction", tags: ["Antique", "Decor"], desc: "Furniture, rustic decor, and vintage glassware.", phone: "541-592-4111", map: "311 N Redwood Hwy, Cave Junction, OR" },
    { id: 'a3', name: "Grants Pass Antique Mall", area: "Grants Pass", tags: ["Mall", "Vintage"], desc: "Large multi-dealer selection of antiques and collectibles.", phone: "541-479-1000", map: "324 SW 6th St, Grants Pass, OR" }
  ];

  const musicData = [
    { id: 'm1', name: "Wild River Brewing", area: "Cave Junction", tags: ["Live Music"], desc: "Local music in the evenings. Great community vibe.", phone: "541-592-3556", map: "595 Redwood Hwy, Cave Junction, OR" },
    { id: 'm2', name: "The Sound Lounge", area: "Grants Pass", tags: ["Bar", "Venue"], desc: "Live music venue for local rock and eclectic shows.", phone: "541-479-0712", map: "225 SE H St, Grants Pass, OR" }
  ];

  const landmarkData = [
    { id: 'l1', name: "Oregon Caves", area: "East Cave Junction", tags: ["Nature", "Museum"], desc: "Guided cave tours and historic lodge.", phone: "541-592-2100", map: "Oregon Caves National Monument OR" },
    { id: 'l3', name: "Kerbyville Museum", area: "Kerby", tags: ["History"], desc: "Pioneer artifacts and local Illinois Valley history.", phone: "541-592-5252", map: "24195 Redwood Hwy, Kerby, OR" }
  ];

  const dataMap = {
    tech: techData,
    antiques: antiqueData,
    music: musicData,
    landmarks: landmarkData
  };

  const PlaceCard = ({ item }) => (
    <div className={`w-full border-2 border-slate-800 p-5 shadow-[6px_6px_0px_0px_rgba(30,41,59,1)] bg-white mb-6 transition-all ${visitedItems[item.id] ? 'bg-slate-50 opacity-60' : ''}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="font-bold text-xl leading-tight text-slate-900">{item.name}</h3>
          <p className="text-[11px] font-mono font-bold text-blue-600 uppercase tracking-widest mt-1">{item.area}</p>
        </div>
        <button onClick={() => toggleVisited(item.id)} className="shrink-0 ml-4 p-1 border-2 border-slate-800 bg-white">
          {visitedItems[item.id] ? <CheckCircle2 size={28} className="text-green-600" /> : <Circle size={28} className="text-slate-300" />}
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {item.tags.map(tag => <span key={tag} className="text-[10px] border border-slate-800 px-2 py-0.5 bg-slate-100 font-bold uppercase">{tag}</span>)}
      </div>
      <p className="text-sm leading-relaxed text-slate-700 mb-5 italic border-l-2 border-slate-200 pl-3">{item.desc}</p>
      <div className="flex gap-3">
        {item.phone && (
          <a href={`tel:${item.phone}`} className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-800 py-3 font-bold text-xs bg-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
            <Phone size={16} /> CALL
          </a>
        )}
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.map)}`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-800 py-3 font-bold text-xs bg-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
          <MapIcon size={16} /> MAP
        </a>
      </div>
    </div>
  );

  if (currentView === 'home') {
    return (
      <div className="min-h-screen bg-[#fffdf9] p-6 font-serif max-w-md mx-auto">
        <header className="text-center mb-10 mt-4 border-b-4 border-slate-800 pb-8 relative">
          <div className="flex justify-center mb-4"><Compass size={48} className="text-slate-800" /></div>
          <h1 className="text-4xl font-black tracking-tighter italic uppercase underline decoration-double">Travel Guides</h1>
          <p className="font-mono text-xs mt-3 uppercase tracking-[0.3em] font-bold text-slate-500">Tailored by Tes</p>
        </header>

        <div className="grid grid-cols-2 gap-5 mb-10">
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setCurrentView(cat.id)} className={`flex flex-col items-center justify-center p-6 border-2 border-slate-800 ${cat.color} shadow-[5px_5px_0px_0px_rgba(30,41,59,1)] active:translate-x-1 active:translate-y-1 active:shadow-none`}>
              <div className="mb-3 p-3 border-2 border-slate-800 rounded-full bg-white">{cat.icon}</div>
              <span className="text-[10px] font-black font-mono uppercase text-center leading-tight tracking-tight">{cat.name}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleCopySource}
          className="w-full flex items-center justify-center gap-2 border-2 border-slate-800 py-4 font-mono font-bold text-xs bg-slate-900 text-white shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] active:shadow-none mb-10"
        >
          {copyStatus ? <Check size={18} /> : <Copy size={18} />}
          {copyStatus ? "SOURCE COPIED!" : "COPY APP SOURCE CODE"}
        </button>

        <footer className="text-center text-[10px] font-mono opacity-40 uppercase tracking-[0.4em] border-t border-slate-200 pt-6">
          CJ-OS v3.0 // Est. 2025
        </footer>
      </div>
    );
  }

  const activeCategory = categories.find(c => c.id === currentView);
  const currentData = dataMap[currentView] || [];

  return (
    <div className="min-h-screen bg-[#fffdf9] font-serif max-w-md mx-auto">
      <nav className="sticky top-0 bg-[#fffdf9]/95 backdrop-blur-sm border-b-4 border-slate-800 px-4 py-5 flex items-center justify-between z-50">
        <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 font-mono font-bold text-xs border-2 border-slate-800 px-3 py-1.5 bg-white shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
          <ChevronLeft size={16} /> HOME
        </button>
        <span className="font-black uppercase italic tracking-tighter text-base border-b-2 border-slate-800 pb-1">{activeCategory.name}</span>
        <button onClick={handleCopySource} className="p-2 border-2 border-slate-800 bg-white">
          {copyStatus ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
        </button>
      </nav>

      <main className="py-8 px-5 pb-24">
        <div className="mb-6 p-4 border-2 border-slate-800 bg-white shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">Download Section Source</span>
          <button onClick={handleCopySource} className="flex items-center gap-2 font-mono font-bold text-[10px] border-2 border-slate-800 px-3 py-1 bg-slate-100">
            {copyStatus ? "COPIED" : "COPY CODE"}
          </button>
        </div>

        {currentData.length > 0 ? (
          currentData.map(item => <PlaceCard key={item.id} item={item} />)
        ) : (
          <div className="py-20 text-center opacity-30 font-mono text-xs uppercase tracking-widest">
            Intel Sync Pending
          </div>
        )}
      </main>
    </div>
  );
};

const APP_SOURCE = `See src/App.jsx in the downloadable project files.`;

export default App;
