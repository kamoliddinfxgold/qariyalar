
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
  const [type, setType] = useState<ReminderType>('medication');

  const categories: { val: ReminderType, label: string, icon: any }[] = [
    { val: 'medication', label: 'Dori', icon: <HeartPulse /> },
    { val: 'prayer', label: 'Namoz', icon: <Sun /> },
    { val: 'water', label: 'Suv', icon: <Droplets /> },
    { val: 'food', label: 'Ovqat', icon: <Utensils /> },
    { val: 'sleep', label: 'Uyqu', icon: <Moon /> },
    { val: 'custom', label: 'Boshqa', icon: <Bell /> },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl animate-in slide-in-from-bottom-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-slate-800">Yangi Reja</h2>
          <button onClick={onClose} className="bg-slate-50 p-3 rounded-full text-slate-400 hover:text-slate-600"><X size={32} /></button>
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Vazifa turi</p>
            <div className="grid grid-cols-3 gap-3">
              {categories.map(c => (
                <button
                  key={c.val}
                  onClick={() => setType(c.val)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-3xl border-2 transition-all ${
                    type === c.val ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl scale-105' : 'bg-slate-50 border-transparent text-slate-400'
                  }`}
                >
                  {c.icon}
                  <span className="text-xs font-bold">{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 rounded-[2rem] p-6 focus-within:ring-4 ring-emerald-100 transition-all">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Vazifa Nomi</p>
              <input 
                type="text" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Dori ichish..."
                className="w-full bg-transparent border-none text-2xl font-extrabold text-slate-800 placeholder:text-slate-300 outline-none"
              />
            </div>

            <div className="bg-slate-50 rounded-[2rem] p-6 focus-within:ring-4 ring-emerald-100 transition-all">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Belgilangan Vaqt</p>
              <input 
                type="time" 
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full bg-transparent border-none text-5xl font-black text-emerald-600 outline-none tabular-nums"
              />
            </div>
          </div>

          <button 
            disabled={!title}
            onClick={() => onAdd({ title, time, type })}
            className="w-full bg-emerald-600 disabled:opacity-30 text-white py-6 rounded-[2.5rem] text-2xl font-black shadow-2xl shadow-emerald-100 active:scale-95 transition-all"
          >
            SAQLASH
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddReminderModal;
