
import React, { useState, useEffect } from 'react';
import { 
  Smile, Meh, Frown, Bell, ChevronRight, 
  HeartPulse, Droplets, Clock, Calendar, 
  Coffee, Sun, Moon, Eye
} from 'lucide-react';
import { Reminder, LogEntry, Settings, DailyMetrics } from '../types';
import { speak } from '../services/VoiceService';

interface DashboardProps {
  reminders: Reminder[];
  addLog: (action: string, status: LogEntry['status']) => void;
  settings: Settings;
  metrics: DailyMetrics;
  onUpdateMetrics: (newMetrics: Partial<DailyMetrics>) => void;
  isCaretaker?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  reminders, 
  addLog, 
  settings, 
  metrics, 
  onUpdateMetrics,
  isCaretaker = false
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [moodState, setMoodState] = useState<'idle' | 'thanks'>('idle');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeReminders = reminders
    .filter(r => r.isActive)
    .sort((a, b) => a.time.localeCompare(b.time));
    
  const nextReminder = activeReminders.find(r => r.time > currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false})) || activeReminders[0];

  const handleMood = (mood: string) => {
    if (isCaretaker) return;
    addLog(`Kayfiyat: ${mood}`, 'mood');
    setMoodState('thanks');
    speak(`Rahmat, kayfiyatingiz ${mood} ekanidan xabardormiz.`, settings.voiceVolume);
    setTimeout(() => setMoodState('idle'), 4000);
  };

  const handleMetricClick = (type: keyof DailyMetrics, value: any, logText: string) => {
    if (isCaretaker) return;
    onUpdateMetrics({ [type]: value });
    addLog(logText, 'completed');
    speak(logText, settings.voiceVolume);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {isCaretaker && (
        <div className="bg-blue-600 text-white p-4 rounded-2xl flex items-center gap-3 shadow-lg shadow-blue-100">
          <Eye size={20} />
          <span className="font-bold text-sm">Monitoring rejimi (Faqat ko'rish)</span>
        </div>
      )}

      {/* Big Clock Section */}
      <div className="flex flex-col items-center py-4">
        <div className="bg-white px-10 py-6 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-white flex flex-col items-center">
          <span className="text-6xl font-[800] text-slate-900 tracking-tight tabular-nums">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <div className="flex items-center gap-2 text-emerald-600 font-bold mt-2 uppercase tracking-widest text-sm">
            <Calendar size={16} />
            {currentTime.toLocaleDateString('uz-UZ', { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
        </div>
      </div>

      {/* Main Greeting & Mood */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
        <h2 className="text-2xl font-extrabold text-slate-800 leading-tight mb-6 relative">
          {isCaretaker ? "Hozirgi holat" : "Assalomu alaykum! O'zingizni qanday his qilyapsiz?"}
        </h2>
        
        {moodState === 'thanks' ? (
          <div className="bg-emerald-50 p-6 rounded-[2rem] flex items-center gap-4 text-emerald-700 animate-in zoom-in">
            <div className="bg-white p-3 rounded-full shadow-sm"><Smile size={32} /></div>
            <span className="font-bold text-lg">Ma'lumot yaqinlaringizga yuborildi.</span>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            <MoodButton active={!isCaretaker} icon={<Smile size={40} />} label="Zo'r" color="text-green-500" onClick={() => handleMood('yaxshi')} />
            <MoodButton active={!isCaretaker} icon={<Meh size={40} />} label="O'rtacha" color="text-amber-500" onClick={() => handleMood('o\'rtacha')} />
            <MoodButton active={!isCaretaker} icon={<Frown size={40} />} label="Yomon" color="text-rose-500" onClick={() => handleMood('yomon')} />
          </div>
        )}
      </div>

      {/* Hero Task Card */}
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-[2.5rem] p-8 shadow-2xl shadow-emerald-200 text-white flex justify-between items-center bento-card">
        <div className="space-y-4">
          <div className="bg-white/20 w-fit px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
            Keyingi Vazifa
          </div>
          <div>
            <h3 className="text-4xl font-black leading-tight">
              {nextReminder ? nextReminder.title : "Hammasi bajarildi"}
            </h3>
            <div className="flex items-center gap-3 mt-2 text-emerald-100">
              <Clock size={24} className="opacity-70" />
              <span className="text-2xl font-bold tracking-widest">{nextReminder ? nextReminder.time : "--:--"}</span>
            </div>
          </div>
        </div>
        <div className="bg-white/10 p-6 rounded-full">
           <Bell size={48} className={nextReminder ? "animate-bounce" : "opacity-30"} />
        </div>
      </div>

      {/* Interactive Grid Stats */}
      <div className="grid grid-cols-2 gap-4 pb-8">
        <MetricCard 
          onClick={() => handleMetricClick('healthStatus', 'Me\'yorda', 'Sog\'liq tekshirildi')}
          icon={<HeartPulse size={32} />} 
          title="Salomatlik" 
          value={metrics.healthStatus} 
          color="bg-rose-50 text-rose-600"
          interactive={!isCaretaker}
        />
        <MetricCard 
          onClick={() => handleMetricClick('waterCount', metrics.waterCount + 1, `${metrics.waterCount + 1}-stakan suv ichildi`)}
          icon={<Droplets size={32} />} 
          title="Suv" 
          value={`${metrics.waterCount} stakan`} 
          color="bg-blue-50 text-blue-600"
          interactive={!isCaretaker}
        />
        <MetricCard 
          onClick={() => handleMetricClick('breakfastDone', true, 'Nonushta qilindi')}
          icon={<Coffee size={32} />} 
          title="Nonushta" 
          value={metrics.breakfastDone ? "Bajarildi" : "Kutilmoqda"} 
          color="bg-amber-50 text-amber-600"
          interactive={!isCaretaker}
        />
        <MetricCard 
          onClick={() => handleMetricClick('sleepHours', 8, 'Uyqu holati yaxshi')}
          icon={<Moon size={32} />} 
          title="Uyqu" 
          value={`${metrics.sleepHours} soat`} 
          color="bg-indigo-50 text-indigo-600"
          interactive={!isCaretaker}
        />
      </div>
    </div>
  );
};

const MoodButton = ({ icon, label, color, onClick, active }: any) => (
  <button 
    onClick={onClick}
    disabled={!active}
    className={`flex flex-col items-center gap-2 p-5 bg-slate-50 rounded-[2rem] border border-transparent transition-all ${active ? 'hover:bg-white hover:shadow-xl active:scale-90' : 'opacity-70 cursor-default'}`}
  >
    <div className={color}>{icon}</div>
    <span className="text-sm font-extrabold text-slate-700">{label}</span>
  </button>
);

const MetricCard = ({ icon, title, value, color, onClick, interactive }: any) => (
  <button 
    onClick={onClick}
    disabled={!interactive}
    className={`p-6 rounded-[2.5rem] ${color.split(' ')[0]} border border-white shadow-sm bento-card text-left w-full focus:outline-none ${!interactive ? 'cursor-default' : 'active:scale-95'}`}
  >
    <div className={`${color.split(' ')[1]} mb-4`}>{icon}</div>
    <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-1">{title}</p>
    <p className="text-xl font-black text-slate-800">{value}</p>
  </button>
);

export default Dashboard;
