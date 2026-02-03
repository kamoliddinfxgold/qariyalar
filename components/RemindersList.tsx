
import React from 'react';
import { Trash2, HeartPulse, Moon, Sun, Droplets, Utensils, Bell, CheckCircle2 } from 'lucide-react';
import { Reminder, ReminderType } from '../types';

interface RemindersListProps {
  reminders: Reminder[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const RemindersList: React.FC<RemindersListProps> = ({ reminders, onToggle, onDelete }) => {
  const getIcon = (type: ReminderType) => {
    switch (type) {
      case 'medication': return <HeartPulse size={32} className="text-rose-500" />;
      case 'prayer': return <Sun size={32} className="text-amber-500" />;
      case 'sleep': return <Moon size={32} className="text-indigo-500" />;
      case 'water': return <Droplets size={32} className="text-blue-500" />;
      case 'food': return <Utensils size={32} className="text-emerald-500" />;
      default: return <Bell size={32} className="text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex justify-between items-end px-2">
        <h2 className="text-3xl font-black text-slate-800">Kunlik Reja</h2>
        <p className="text-emerald-600 font-bold bg-emerald-50 px-4 py-1 rounded-full text-sm">
          {reminders.filter(r => r.isActive).length} ta faol
        </p>
      </div>
      
      {reminders.length === 0 ? (
        <div className="py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
          <p className="text-slate-400 font-bold text-lg">Hali vazifalar yo'q.</p>
          <p className="text-slate-300 text-sm uppercase tracking-widest mt-2">Tepada + tugmasini bosing</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reminders.sort((a,b) => a.time.localeCompare(b.time)).map((reminder) => (
            <div 
              key={reminder.id}
              className={`bg-white p-6 rounded-[2.5rem] flex items-center justify-between border-2 transition-all ${
                reminder.isActive ? 'border-transparent shadow-md' : 'border-slate-50 opacity-50 grayscale'
              }`}
            >
              <div className="flex items-center gap-5">
                <div className="bg-slate-50 p-4 rounded-3xl">
                  {getIcon(reminder.type)}
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-800 leading-none">{reminder.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-emerald-600 font-black text-xl tracking-tighter">{reminder.time}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onToggle(reminder.id)}
                  className={`w-16 h-10 rounded-full transition-all flex items-center px-1 ${
                    reminder.isActive ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full bg-white shadow-sm transition-all ${
                    reminder.isActive ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
                <button 
                  onClick={() => onDelete(reminder.id)}
                  className="p-4 text-slate-200 hover:text-rose-500 active:scale-90 transition-all"
                >
                  <Trash2 size={28} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RemindersList;
