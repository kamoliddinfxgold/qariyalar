
import React, { useState } from 'react';
// Add missing HeartPulse and Droplets imports to resolve "Cannot find name" errors on lines 72 and 78.
import { Smile, Meh, Frown, Bell, ChevronRight, Heart, HeartPulse, Droplets } from 'lucide-react';
import { Reminder, LogEntry, Settings } from '../types';
import { speak } from '../services/VoiceService';

interface DashboardProps {
  reminders: Reminder[];
  addLog: (action: string, status: LogEntry['status']) => void;
  settings: Settings;
}

const Dashboard: React.FC<DashboardProps> = ({ reminders, addLog, settings }) => {
  const [moodReported, setMoodReported] = useState(false);

  const activeReminders = reminders.filter(r => r.isActive).sort((a, b) => a.time.localeCompare(b.time));
  const nextReminder = activeReminders[0];

  const handleMood = (mood: 'yaxshi' | 'o\'rtacha' | 'yomon') => {
    addLog(`Kayfiyat: ${mood}`, 'mood');
    setMoodReported(true);
    speak(`Kayfiyatingiz ${mood} ekanidan xabar topdik. Yaqinlaringizga bu haqda bildirdik.`, settings.voiceVolume);
    setTimeout(() => setMoodReported(false), 5000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 z-0"></div>
        <div className="relative z-10">
          <h2 className="text-xl font-bold text-slate-800">Sog'ligingiz joyidami?</h2>
          <p className="text-slate-500 mt-1 mb-6">Bugun o'zingizni qanday his qilyapsiz?</p>
          
          {moodReported ? (
            <div className="flex items-center gap-3 text-emerald-600 bg-emerald-50 p-4 rounded-2xl animate-in zoom-in">
              <Heart className="fill-emerald-600" />
              <span className="font-bold">Rahmat! Ma'lumot yaqinlaringizga yuborildi.</span>
            </div>
          ) : (
            <div className="flex gap-4">
              <MoodBtn icon={<Smile size={32} />} label="Yaxshi" color="text-green-500" onClick={() => handleMood('yaxshi')} />
              <MoodBtn icon={<Meh size={32} />} label="O'rtacha" color="text-amber-500" onClick={() => handleMood('o\'rtacha')} />
              <MoodBtn icon={<Frown size={32} />} label="Yomon" color="text-rose-500" onClick={() => handleMood('yomon')} />
            </div>
          )}
        </div>
      </div>

      {/* Next Task Card */}
      <div className="bg-emerald-600 rounded-3xl p-6 shadow-lg shadow-emerald-200 text-white flex justify-between items-center group active:scale-[0.98] transition-all">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-500 p-4 rounded-2xl">
            <Bell className="animate-bounce" />
          </div>
          <div>
            <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest">Keyingi eslatma</p>
            <h3 className="text-2xl font-bold">{nextReminder ? nextReminder.title : "Hozircha yo'q"}</h3>
            <p className="text-emerald-100 flex items-center gap-1">
              <span className="font-mono text-xl">{nextReminder ? nextReminder.time : "--:--"}</span>
            </p>
          </div>
        </div>
        <ChevronRight className="opacity-50 group-hover:opacity-100" />
      </div>

      {/* Quick Summary Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          title="Dori ichildi" 
          value="3/4" 
          icon={<HeartPulse className="text-rose-500" />} 
          bg="bg-rose-50" 
        />
        <StatCard 
          title="Suv ichildi" 
          value="1.2L" 
          icon={<Droplets className="text-blue-500" />} 
          bg="bg-blue-50" 
        />
      </div>

      <div className="p-4 bg-slate-100 rounded-2xl text-center">
        <p className="text-slate-500 text-sm italic">"Sog'lik — bu tuman boylikdan afzal."</p>
      </div>
    </div>
  );
};

const MoodBtn = ({ icon, label, color, onClick }: { icon: React.ReactNode, label: string, color: string, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="flex-1 flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all active:scale-90"
  >
    <div className={color}>{icon}</div>
    <span className="text-xs font-bold text-slate-600">{label}</span>
  </button>
);

const StatCard = ({ title, value, icon, bg }: { title: string, value: string, icon: React.ReactNode, bg: string }) => (
  <div className={`p-5 rounded-3xl ${bg} flex flex-col gap-2`}>
    <div className="p-2 w-fit bg-white rounded-xl shadow-sm">
      {icon}
    </div>
    <div>
      <p className="text-slate-500 text-xs font-bold uppercase">{title}</p>
      <p className="text-xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

export default Dashboard;
