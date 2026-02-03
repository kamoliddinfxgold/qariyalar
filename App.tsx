
import React, { useState, useEffect } from 'react';
import { 
  Home, Settings as SettingsIcon, Plus, 
  Activity, Clock, User as UserIcon, ShieldAlert,
  ArrowRight, ArrowLeft, Copy, Check, Users,
  HeartPulse, Phone, Key, Smartphone
} from 'lucide-react';
import { User, UserRole, Connection, Reminder, Settings, LogEntry, DailyMetrics } from './types';
import Dashboard from './components/Dashboard';
import RemindersList from './components/RemindersList';
import SettingsPanel from './components/SettingsPanel';
import SOSButton from './components/SOSButton';
import AddReminderModal from './components/AddReminderModal';
import FamilyFeed from './components/FamilyFeed';
import ReminderAlertModal from './components/ReminderAlertModal';
import { speak } from './services/VoiceService';

const App: React.FC = () => {
  // --- STATE ---
  const [appState, setAppState] = useState<'selection' | 'reg-elderly' | 'reg-caretaker' | 'main'>('selection');
  const [regStep, setRegStep] = useState(1);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('nh_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  // Registration Forms State
  const [regData, setRegData] = useState<Partial<User>>({});
  const [targetId, setTargetId] = useState('');
  const [relationship, setRelationship] = useState('O\'g\'il/Qiz');

  // Shared Data
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem('nh_reminders');
    return saved ? JSON.parse(saved) : [];
  });
  const [logs, setLogs] = useState<LogEntry[]>(() => {
    const saved = localStorage.getItem('nh_logs');
    return saved ? JSON.parse(saved) : [];
  });
  const [metrics, setMetrics] = useState<DailyMetrics>(() => {
    const saved = localStorage.getItem('nh_metrics');
    return saved ? JSON.parse(saved) : { waterCount: 0, breakfastDone: false, healthStatus: "Me'yorda", sleepHours: 8 };
  });
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('nh_settings');
    return saved ? JSON.parse(saved) : { voiceEnabled: true, voiceVolume: 0.9, notifyFamily: true, inactivityAlert: true, voiceType: 'warm' };
  });

  const [activeTab, setActiveTab] = useState<'home' | 'reminders' | 'feed' | 'settings'>('home');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeAlert, setActiveAlert] = useState<Reminder | null>(null);

  // --- PERSISTENCE ---
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('nh_user', JSON.stringify(currentUser));
      setAppState('main');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('nh_reminders', JSON.stringify(reminders));
    localStorage.setItem('nh_logs', JSON.stringify(logs));
    localStorage.setItem('nh_metrics', JSON.stringify(metrics));
    localStorage.setItem('nh_settings', JSON.stringify(settings));
  }, [reminders, logs, metrics, settings]);

  // --- LOGIC ---
  const generateID = () => `NH-2025-${Math.floor(1000 + Math.random() * 9000)}`;

  const handleElderlyReg = () => {
    if (regStep < 4) {
      setRegStep(regStep + 1);
      if (regStep === 3) {
        setRegData(prev => ({ ...prev, uniqueCode: generateID(), role: 'elderly', id: 'user_' + Date.now() }));
      }
    } else {
      setCurrentUser(regData as User);
    }
  };

  const handleCaretakerReg = () => {
    if (regStep < 4) {
      setRegStep(regStep + 1);
      if (regStep === 2) {
        // Mock verification logic
        console.log("Connecting to ID:", targetId);
      }
    } else {
      const newUser: User = {
        id: 'caretaker_' + Date.now(),
        name: regData.name || 'Mehmon',
        surname: regData.surname || '',
        phone: regData.phone || '',
        role: 'caretaker'
      };
      setCurrentUser(newUser);
    }
  };

  const addLog = (action: string, status: LogEntry['status']) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      action,
      status
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // --- VIEWS ---

  if (appState === 'selection') {
    return (
      <div className="h-screen bg-slate-50 flex flex-col p-8 justify-center items-center gap-8 text-center animate-in fade-in duration-500">
        <div className="space-y-2">
          <div className="w-24 h-24 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-emerald-200">
            <HeartPulse size={48} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter">Nurli Hayot</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Xush kelibsiz!</p>
        </div>

        <div className="w-full space-y-4">
          <button 
            onClick={() => setAppState('reg-elderly')}
            className="w-full bg-white p-8 rounded-[2.5rem] border-2 border-emerald-100 shadow-xl shadow-slate-200/50 flex flex-col items-center gap-2 group active:scale-95 transition-all"
          >
            <Smartphone size={40} className="text-emerald-600" />
            <span className="text-2xl font-black text-slate-800">Men keksaman</span>
            <span className="text-sm text-slate-400 font-medium leading-tight">Dori ichish va eslatmalar olish uchun</span>
          </button>

          <button 
            onClick={() => setAppState('reg-caretaker')}
            className="w-full bg-emerald-600 p-8 rounded-[2.5rem] shadow-xl shadow-emerald-200 flex flex-col items-center gap-2 group active:scale-95 transition-all"
          >
            <Users size={40} className="text-emerald-100" />
            <span className="text-2xl font-black text-white">Men nazoratchiman</span>
            <span className="text-sm text-emerald-100/70 font-medium leading-tight">Yaqiningizni nazorat qilish uchun</span>
          </button>
        </div>
      </div>
    );
  }

  if (appState === 'reg-elderly') {
    return (
      <div className="h-screen bg-white flex flex-col p-8 animate-in slide-in-from-right duration-500">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => regStep > 1 ? setRegStep(regStep-1) : setAppState('selection')} className="p-3 bg-slate-50 rounded-2xl"><ArrowLeft /></button>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Ro'yxatdan o'tish</h2>
            <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest">Qadam {regStep} / 4</p>
          </div>
        </div>

        <div className="flex-1 space-y-8">
          {regStep === 1 && (
            <div className="space-y-4">
              <InputBlock label="Ismingiz" value={regData.name || ''} onChange={(v) => setRegData({...regData, name: v})} placeholder="Ismingizni kiriting" />
              <InputBlock label="Familiyangiz" value={regData.surname || ''} onChange={(v) => setRegData({...regData, surname: v})} placeholder="Familiyangizni kiriting" />
              <InputBlock label="Telefon" value={regData.phone || ''} onChange={(v) => setRegData({...regData, phone: v})} placeholder="+998" />
              <InputBlock label="Tug'ilgan yil" value={regData.birthYear?.toString() || ''} onChange={(v) => setRegData({...regData, birthYear: parseInt(v)})} placeholder="1960" type="number" />
            </div>
          )}

          {regStep === 2 && (
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-800 mb-4">Sog'liq ma'lumotlari</h3>
              <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Kasalliklaringizni belgilang</p>
              <div className="grid grid-cols-2 gap-3">
                {['Gipertoniya', 'Diabet', 'Yurak', 'Astma'].map(d => (
                  <button 
                    key={d}
                    onClick={() => {
                      const current = regData.diseases || [];
                      setRegData({...regData, diseases: current.includes(d) ? current.filter(x => x !== d) : [...current, d]});
                    }}
                    className={`p-4 rounded-3xl border-2 font-bold transition-all ${regData.diseases?.includes(d) ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-slate-50 border-transparent text-slate-500'}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <InputBlock label="Allergiyalar" value={regData.allergies || ''} onChange={(v) => setRegData({...regData, allergies: v})} placeholder="Masalan: Penitsillin" />
            </div>
          )}

          {regStep === 3 && (
            <div className="space-y-6 flex flex-col items-center">
              <Key size={64} className="text-emerald-600 mb-4" />
              <h3 className="text-2xl font-black text-slate-800 text-center">Xavfsizlik PIN kodi</h3>
              <p className="text-center text-slate-400">4 xonali maxfiy kodni o'ylab toping</p>
              <div className="flex gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`w-14 h-14 rounded-2xl border-2 ${regData.pinCode?.length === i ? 'border-emerald-600' : 'border-slate-100'} bg-slate-50`}></div>
                ))}
              </div>
              <input 
                type="password" 
                maxLength={4}
                autoFocus
                className="opacity-0 absolute"
                onChange={(e) => setRegData({...regData, pinCode: e.target.value})}
              />
            </div>
          )}

          {regStep === 4 && (
            <div className="bg-emerald-600 rounded-[3rem] p-10 text-white text-center space-y-6 shadow-2xl shadow-emerald-200">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Check size={32} />
              </div>
              <h3 className="text-2xl font-black">Tayyor!</h3>
              <div className="space-y-2">
                <p className="text-emerald-100 opacity-80 text-xs font-bold uppercase tracking-widest">Sizning noyob ID raqamingiz:</p>
                <div className="bg-white p-6 rounded-[2rem] text-emerald-900 text-3xl font-black tracking-widest flex items-center justify-between">
                  <span>{regData.uniqueCode}</span>
                  <Copy size={24} className="opacity-40" />
                </div>
              </div>
              <p className="text-sm text-emerald-100/70 font-medium">Bu ID ni yaqinlaringizga yuboring, ular sizni nazorat qila olishadi.</p>
            </div>
          )}
        </div>

        <button 
          onClick={handleElderlyReg}
          className="w-full bg-slate-900 text-white py-6 rounded-[2rem] text-xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
        >
          {regStep === 4 ? 'BOSHLASH' : 'KEYINGI'}
          {regStep < 4 && <ArrowRight />}
        </button>
      </div>
    );
  }

  if (appState === 'reg-caretaker') {
    return (
      <div className="h-screen bg-white flex flex-col p-8 animate-in slide-in-from-right duration-500">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => regStep > 1 ? setRegStep(regStep-1) : setAppState('selection')} className="p-3 bg-slate-50 rounded-2xl"><ArrowLeft /></button>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Nazoratchi kirishi</h2>
            <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest">Qadam {regStep} / 4</p>
          </div>
        </div>

        <div className="flex-1 space-y-8">
          {regStep === 1 && (
            <div className="space-y-4">
              <InputBlock label="Ismingiz" value={regData.name || ''} onChange={(v) => setRegData({...regData, name: v})} placeholder="Ismingizni kiriting" />
              <InputBlock label="Familiyangiz" value={regData.surname || ''} onChange={(v) => setRegData({...regData, surname: v})} placeholder="Familiyangizni kiriting" />
              <InputBlock label="Telefon" value={regData.phone || ''} onChange={(v) => setRegData({...regData, phone: v})} placeholder="+998" />
            </div>
          )}

          {regStep === 2 && (
            <div className="space-y-6">
              <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100">
                <h3 className="text-lg font-black text-emerald-900 mb-2">Keksani bog'lash</h3>
                <p className="text-sm text-emerald-700/70 font-medium">Yaqiningiz taqdim etgan NH-2025-XXXX formatidagi ID raqamni kiriting.</p>
              </div>
              <InputBlock label="Keksaning ID raqami" value={targetId} onChange={setTargetId} placeholder="NH-2025-0000" />
              <div className="space-y-2">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Munosabatingiz</p>
                <select 
                  className="w-full p-6 bg-slate-50 rounded-[2rem] font-bold text-slate-800 outline-none border-2 border-transparent focus:border-emerald-600"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                >
                  <option>O'g'il</option>
                  <option>Qiz</option>
                  <option>Nevara</option>
                  <option>Shifokor</option>
                  <option>Do'st</option>
                </select>
              </div>
            </div>
          )}

          {regStep === 3 && (
            <div className="flex flex-col items-center justify-center text-center space-y-6 py-10">
              <div className="relative">
                <div className="w-32 h-32 bg-emerald-100 rounded-full animate-ping absolute inset-0 opacity-50"></div>
                <div className="w-32 h-32 bg-white rounded-full border-4 border-emerald-600 flex items-center justify-center relative z-10">
                  <Clock size={48} className="text-emerald-600 animate-pulse" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-800">Tasdiq kutilmoqda...</h3>
              <p className="text-slate-400 font-medium px-4">Yaqiningiz telefoniga so'rov yuborildi. U tasdiqlamaguncha kutib turing.</p>
              <div className="bg-slate-50 p-6 rounded-[2rem] w-full text-left">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Kimga so'rov yuborildi:</p>
                <p className="font-extrabold text-slate-800">{targetId} foydalanuvchisi</p>
              </div>
            </div>
          )}

          {regStep === 4 && (
            <div className="bg-emerald-600 rounded-[3rem] p-10 text-white text-center space-y-6 shadow-2xl shadow-emerald-200">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Check size={32} />
              </div>
              <h3 className="text-3xl font-black tracking-tight">Muvaffaqiyatli!</h3>
              <p className="text-emerald-100 font-medium text-lg leading-relaxed">Keksa foydalanuvchi tasdiqladi! Endi siz uning salomatligini real vaqtda nazorat qila olasiz.</p>
              <ul className="text-left space-y-3 bg-white/10 p-6 rounded-[2rem]">
                <li className="flex items-center gap-3 font-bold text-emerald-50"><Check size={20} /> Dori ichish holati</li>
                <li className="flex items-center gap-3 font-bold text-emerald-50"><Check size={20} /> SOS signallari</li>
                <li className="flex items-center gap-3 font-bold text-emerald-50"><Check size={20} /> Kunlik metrics</li>
              </ul>
            </div>
          )}
        </div>

        <button 
          onClick={handleCaretakerReg}
          className="w-full bg-slate-900 text-white py-6 rounded-[2rem] text-xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
        >
          {regStep === 4 ? 'BOSHLASH' : 'KEYINGI'}
          {regStep < 4 && <ArrowRight />}
        </button>
      </div>
    );
  }

  // --- MAIN DASHBOARD VIEW ---
  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-slate-50 relative overflow-hidden font-jakarta">
      <header className="bg-white px-8 pt-12 pb-6 flex justify-between items-center shrink-0 shadow-sm z-30">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-emerald-600">
            {currentUser?.role === 'caretaker' ? 'Monitoring' : 'Nurli Hayot'}
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
              {currentUser?.role === 'caretaker' ? `Bemor: ${targetId || 'NH-2025-XXXX'}` : 'Tizim Ishlamoqda'}
            </p>
          </div>
        </div>
        {currentUser?.role === 'elderly' && (
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-emerald-200 transition-all active:scale-90"
          >
            <Plus size={32} strokeWidth={3} />
          </button>
        )}
      </header>

      <main className="flex-1 overflow-y-auto pb-32 px-6 pt-4 custom-scrollbar">
        {activeTab === 'home' && (
          <Dashboard 
            reminders={reminders} 
            addLog={addLog} 
            settings={settings} 
            metrics={metrics}
            onUpdateMetrics={(m) => setMetrics(prev => ({...prev, ...m}))}
            isCaretaker={currentUser?.role === 'caretaker'}
          />
        )}
        {activeTab === 'reminders' && (
          <RemindersList 
            reminders={reminders} 
            onToggle={(id) => setReminders(prev => prev.map(r => r.id === id ? {...r, isActive: !r.isActive} : r))} 
            onDelete={(id) => setReminders(prev => prev.filter(r => r.id !== id))} 
          />
        )}
        {activeTab === 'feed' && <FamilyFeed logs={logs} />}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {currentUser?.role === 'elderly' && (
              <div className="bg-emerald-600 p-8 rounded-[2.5rem] text-white space-y-4 shadow-xl">
                <h3 className="text-xs font-black uppercase tracking-widest opacity-70">Sizning ID raqamingiz</h3>
                <div className="text-3xl font-black">{currentUser.uniqueCode}</div>
                <button className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl text-sm font-bold active:scale-95">
                  <Smartphone size={16} /> Yaqinlarga yuborish
                </button>
              </div>
            )}
            <SettingsPanel settings={settings} onUpdate={setSettings} />
          </div>
        )}
      </main>

      <div className="fixed bottom-32 right-8 z-50">
        <SOSButton onTrigger={() => {
          addLog("SOS: Yordam so'raldi!", 'sos');
          speak("Xabar yuborildi, yordam kelmoqda.", settings.voiceVolume);
        }} />
      </div>

      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/80 backdrop-blur-2xl border-t border-slate-100 h-28 flex items-center justify-around px-6 safe-bottom z-40">
        <NavBtn active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Home size={32} />} label="Uy" />
        <NavBtn active={activeTab === 'reminders'} onClick={() => setActiveTab('reminders')} icon={<Clock size={32} />} label="Reja" />
        <NavBtn active={activeTab === 'feed'} onClick={() => setActiveTab('feed')} icon={<Activity size={32} />} label="Holat" />
        <NavBtn active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<SettingsIcon size={32} />} label="Sozlamalar" />
      </nav>

      {isAddModalOpen && (
        <AddReminderModal 
          onClose={() => setIsAddModalOpen(false)} 
          onAdd={(rem) => {
            setReminders(prev => [...prev, { ...rem, id: Math.random().toString(36).substr(2, 9), isActive: true }]);
            setIsAddModalOpen(false);
          }} 
        />
      )}

      {activeAlert && (
        <ReminderAlertModal 
          reminder={activeAlert}
          onComplete={() => {
            addLog(`${activeAlert.title} - Bajarildi`, 'completed');
            setActiveAlert(null);
          }}
          onSkip={() => {
            addLog(`${activeAlert.title} - O'tkazib yuborildi`, 'skipped');
            setActiveAlert(null);
          }}
        />
      )}
    </div>
  );
};

const InputBlock = ({ label, value, onChange, placeholder, type = 'text' }: any) => (
  <div className="space-y-2">
    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <input 
      type={type}
      className="w-full p-6 bg-slate-50 rounded-[2rem] font-bold text-slate-800 outline-none border-2 border-transparent focus:border-emerald-600 transition-all placeholder:text-slate-200"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  </div>
);

const NavBtn = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-emerald-600' : 'text-slate-400 opacity-60'}`}>
    <div className={`p-3 rounded-2xl transition-all ${active ? 'bg-emerald-50 scale-110' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
  </button>
);

export default App;
