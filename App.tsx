
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Bell, 
  Home, 
  Settings as SettingsIcon, 
  User, 
  Plus, 
  Activity, 
  Droplets, 
  Utensils, 
  Moon, 
  Sun,
  HeartPulse,
  PhoneCall,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { Reminder, ReminderType, Settings, LogEntry } from './types';
import Dashboard from './components/Dashboard';
import RemindersList from './components/RemindersList';
import SettingsPanel from './components/SettingsPanel';
import SOSButton from './components/SOSButton';
import AddReminderModal from './components/AddReminderModal';
import FamilyFeed from './components/FamilyFeed';
import { speak } from './services/VoiceService';

const INITIAL_REMINDERS: Reminder[] = [
  { id: '1', title: 'Ertalabki dori', time: '08:00', isActive: true, type: 'medication' },
  { id: '2', title: 'Peshin namozi', time: '13:00', isActive: true, type: 'prayer' },
  { id: '3', title: 'Suv ichish', time: '10:00', isActive: true, type: 'water' },
  { id: '4', title: 'Tushlik vaqti', time: '13:30', isActive: true, type: 'food' },
];

const INITIAL_SETTINGS: Settings = {
  voiceEnabled: true,
  voiceVolume: 0.8,
  notifyFamily: true,
  inactivityAlert: true,
  voiceType: 'warm'
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'reminders' | 'feed' | 'settings'>('home');
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem('reminders');
    return saved ? JSON.parse(saved) : INITIAL_REMINDERS;
  });
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Persist state
  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  // Activity monitor
  useEffect(() => {
    const handleActivity = () => setLastActivity(Date.now());
    window.addEventListener('mousedown', handleActivity);
    window.addEventListener('touchstart', handleActivity);
    return () => {
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
    };
  }, []);

  // Reminder Engine
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      reminders.forEach(reminder => {
        if (reminder.isActive && reminder.time === currentTime) {
          const todayStr = now.toDateString();
          if (reminder.lastTriggered !== todayStr) {
            triggerReminder(reminder);
          }
        }
      });

      // Check inactivity (alert after 2 hours of no interaction)
      if (settings.inactivityAlert && Date.now() - lastActivity > 120 * 60 * 1000) {
        triggerInactivityAlert();
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [reminders, settings, lastActivity]);

  const triggerReminder = (reminder: Reminder) => {
    setReminders(prev => prev.map(r => 
      r.id === reminder.id ? { ...r, lastTriggered: new Date().toDateString() } : r
    ));

    if (settings.voiceEnabled) {
      const message = `Assalomu alaykum. Hozir ${reminder.title} vaqti bo'ldi. Iltimos, unutmang.`;
      speak(message, settings.voiceVolume);
    }

    addLog(`Eslatma: ${reminder.title}`, 'completed');
  };

  const triggerInactivityAlert = () => {
    if (settings.notifyFamily) {
      addLog("Foydalanuvchi uzoq vaqt harakatsiz", 'sos');
      speak("Siz uzoq vaqt harakatsiz qoldingiz. Yaqinlaringizga xabar yuborilmoqda.", settings.voiceVolume);
    }
    setLastActivity(Date.now()); // Reset to prevent spam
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

  const handleAddReminder = (newReminder: Omit<Reminder, 'id' | 'isActive'>) => {
    const reminder: Reminder = {
      ...newReminder,
      id: Math.random().toString(36).substr(2, 9),
      isActive: true
    };
    setReminders(prev => [...prev, reminder]);
    setIsAddModalOpen(false);
    speak("Yangi eslatma qo'shildi.", settings.voiceVolume);
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 relative overflow-hidden shadow-2xl">
      {/* Header */}
      <header className="bg-emerald-600 text-white p-6 pt-10 pb-4 flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Nurli Hayot</h1>
          <p className="text-emerald-100 text-sm">Xayrli kun, Ota/Ona</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="p-3 bg-emerald-500 rounded-full hover:bg-emerald-400 transition-colors shadow-lg active:scale-95"
          >
            <Plus size={28} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-4 custom-scrollbar">
        {activeTab === 'home' && (
          <Dashboard 
            reminders={reminders} 
            addLog={addLog} 
            settings={settings}
          />
        )}
        {activeTab === 'reminders' && (
          <RemindersList 
            reminders={reminders} 
            onToggle={toggleReminder} 
            onDelete={deleteReminder}
          />
        )}
        {activeTab === 'feed' && (
          <FamilyFeed logs={logs} />
        )}
        {activeTab === 'settings' && (
          <SettingsPanel 
            settings={settings} 
            onUpdate={setSettings} 
          />
        )}
      </main>

      {/* Global SOS Button (Floating above nav) */}
      <div className="fixed bottom-24 right-6 z-50">
        <SOSButton onTrigger={() => {
          addLog("SOS tugmasi bosildi!", 'sos');
          speak("Xavotir olmang, yaqinlaringizga xabar yuborildi va yordam chaqirildi.", settings.voiceVolume);
        }} />
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white border-t border-slate-200 h-20 shrink-0 flex items-center justify-around px-2 safe-bottom z-40">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
          icon={<Home size={28} />} 
          label="Asosiy" 
        />
        <NavButton 
          active={activeTab === 'reminders'} 
          onClick={() => setActiveTab('reminders')} 
          icon={<Clock size={28} />} 
          label="Eslatmalar" 
        />
        <NavButton 
          active={activeTab === 'feed'} 
          onClick={() => setActiveTab('feed')} 
          icon={<Activity size={28} />} 
          label="Yaqinlar" 
        />
        <NavButton 
          active={activeTab === 'settings'} 
          onClick={() => setActiveTab('settings')} 
          icon={<SettingsIcon size={28} />} 
          label="Sozlamalar" 
        />
      </nav>

      {/* Modals */}
      {isAddModalOpen && (
        <AddReminderModal 
          onClose={() => setIsAddModalOpen(false)} 
          onAdd={handleAddReminder} 
        />
      )}
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 w-1/4 ${
      active ? 'text-emerald-600' : 'text-slate-400'
    }`}
  >
    <div className={`p-2 rounded-xl transition-colors ${active ? 'bg-emerald-50' : 'bg-transparent'}`}>
      {icon}
    </div>
    <span className={`text-[11px] font-bold uppercase tracking-wider ${active ? 'opacity-100' : 'opacity-60'}`}>
      {label}
    </span>
  </button>
);

export default App;
