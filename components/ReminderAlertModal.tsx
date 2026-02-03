
import React from 'react';
import { Check, X, Bell, HeartPulse, Sun, Droplets, Utensils, Moon } from 'lucide-react';
import { Reminder, ReminderType } from '../types';

interface ReminderAlertModalProps {
  reminder: Reminder;
  onComplete: () => void;
  onSkip: () => void;
}

const ReminderAlertModal: React.FC<ReminderAlertModalProps> = ({ reminder, onComplete, onSkip }) => {
  const getIcon = (type: ReminderType) => {
    switch (type) {
      case 'medication': return <HeartPulse size={80} className="text-rose-500" />;
      case 'prayer': return <Sun size={80} className="text-amber-500" />;
      case 'water': return <Droplets size={80} className="text-blue-500" />;
      case 'food': return <Utensils size={80} className="text-emerald-500" />;
      case 'sleep': return <Moon size={80} className="text-indigo-500" />;
      default: return <Bell size={80} className="text-emerald-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-emerald-600 flex flex-col items-center justify-center p-6 text-center text-white animate-in fade-in zoom-in duration-300">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500 to-emerald-700 opacity-50"></div>
      
      <div className="relative z-10 space-y-8 max-w-sm w-full">
        <div className="bg-white p-8 rounded-[3rem] shadow-2xl inline-block animate-bounce mb-4">
          {getIcon(reminder.type)}
        </div>
        
        <div>
          <h2 className="text-4xl font-black mb-2 leading-tight uppercase">{reminder.title} VAQTI!</h2>
          <p className="text-emerald-100 text-xl font-medium">Iltimos, buni bajarishni unutmang.</p>
        </div>

        <div className="flex flex-col gap-4 w-full pt-4">
          <button 
            onClick={onComplete}
            className="w-full bg-white text-emerald-700 py-6 rounded-[2.5rem] text-3xl font-black shadow-xl active:scale-95 flex items-center justify-center gap-3"
          >
            <Check size={40} strokeWidth={4} />
            BAJARILDI
          </button>
          
          <button 
            onClick={onSkip}
            className="w-full bg-emerald-800/30 text-emerald-100 py-4 rounded-[2rem] text-xl font-bold active:scale-95 flex items-center justify-center gap-2"
          >
            <X size={24} />
            O'tkazib yuborish
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderAlertModal;
