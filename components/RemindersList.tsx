
import React from 'react';
import { Trash2, HeartPulse, Moon, Sun, Droplets, Utensils, Bell } from 'lucide-react';
import { Reminder, ReminderType } from '../types';

interface RemindersListProps {
  reminders: Reminder[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const RemindersList: React.FC<RemindersListProps> = ({ reminders, onToggle, onDelete }) => {
  const getIcon = (type: ReminderType) => {
    switch (type) {
      case 'medication': return <HeartPulse className="text-rose-500" />;
      case 'prayer': return <Sun className="text-amber-500" />;
      case 'sleep': return <Moon className="text-indigo-500" />;
      case 'water': return <Droplets className="text-blue-500" />;
      case 'food': return <Utensils className="text-emerald-500" />;
      default: return <Bell className="text-slate-500" />;
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800 px-2 flex items-center justify-between">
        Kunlik tartib
        <span className="text-sm font-normal text-slate-400">{reminders.length} ta jami</span>
      </h2>
      
      {reminders.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-slate-400">Hech qanday eslatma yo'q.</p>
        </div>
      ) : (
        reminders.sort((a,b) => a.time.localeCompare(b.time)).map((reminder) => (
          <div 
            key={reminder.id}
            className={`group bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between transition-all ${
              !reminder.isActive ? 'opacity-60 grayscale-[0.5]' : 'shadow-sm'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl bg-slate-50 group-hover:bg-white group-hover:shadow-inner transition-all`}>
                {getIcon(reminder.type)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 leading-none">{reminder.title}</h3>
                <p className="text-emerald-600 font-mono text-lg mt-1">{reminder.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => onToggle(reminder.id)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none ${
                  reminder.isActive ? 'bg-emerald-500' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    reminder.isActive ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
              <button 
                onClick={() => onDelete(reminder.id)}
                className="p-3 text-slate-300 hover:text-rose-500 transition-colors"
              >
                <Trash2 size={24} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default RemindersList;
