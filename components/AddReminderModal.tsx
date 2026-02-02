
import React, { useState } from 'react';
import { X, Clock, Type, HeartPulse, Droplets, Utensils, Moon, Sun, Bell } from 'lucide-react';
import { ReminderType } from '../types';

interface AddReminderModalProps {
  onClose: () => void;
  onAdd: (reminder: { title: string, time: string, type: ReminderType }) => void;
}

const AddReminderModal: React.FC<AddReminderModalProps> = ({ onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('08:00');
  const [type, setType] = useState<ReminderType>('custom');

  const types: { val: ReminderType, label: string, icon: React.ReactNode }[] = [
    { val: 'medication', label: 'Dori', icon: <HeartPulse size={20}/> },
    { val: 'prayer', label: 'Namoz', icon: <Sun size={20}/> },
    { val: 'water', label: 'Suv', icon: <Droplets size={20}/> },
    { val: 'food', label: 'Ovqat', icon: <Utensils size={20}/> },
    { val: 'sleep', label: 'Uyqu', icon: <Moon size={20}/> },
    { val: 'custom', label: 'Boshqa', icon: <Bell size={20}/> },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-bottom-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Yangi eslatma</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600"><X /></button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Turi</label>
            <div className="grid grid-cols-3 gap-2">
              {types.map(t => (
                <button
                  key={t.val}
                  onClick={() => setType(t.val)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-2xl border transition-all ${
                    type === t.val ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400'
                  }`}
                >
                  {t.icon}
                  <span className="text-[10px] font-bold">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Nomi</label>
            <div className="relative">
              <input 
                type="text" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Masalan: Shifokorga tel..."
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-lg font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <Type className="absolute right-4 top-4 text-slate-300" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Vaqti</label>
            <div className="relative">
              <input 
                type="time" 
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-3xl font-mono font-bold text-emerald-600 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <Clock className="absolute right-4 top-6 text-slate-300" />
            </div>
          </div>

          <button 
            disabled={!title}
            onClick={() => onAdd({ title, time, type })}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white py-5 rounded-[2rem] text-xl font-bold shadow-xl shadow-emerald-200 transition-all active:scale-95 mt-4"
          >
            Qo'shish
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddReminderModal;
