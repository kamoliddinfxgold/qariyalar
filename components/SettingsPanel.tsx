
import React from 'react';
import { Volume2, Bell, Share2, Activity, Info, ShieldCheck } from 'lucide-react';
import { Settings } from '../types';

interface SettingsPanelProps {
  settings: Settings;
  onUpdate: (settings: Settings) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onUpdate }) => {
  const toggle = (key: keyof Settings) => {
    onUpdate({ ...settings, [key]: !settings[key] });
  };

  const handleVolume = (val: string) => {
    onUpdate({ ...settings, voiceVolume: parseFloat(val) });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800 px-2">Sozlamalar</h2>

      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
        <SettingToggle 
          icon={<Volume2 className="text-indigo-500" />} 
          label="Ovozli eslatmalar" 
          active={settings.voiceEnabled} 
          onToggle={() => toggle('voiceEnabled')} 
        />
        
        {settings.voiceEnabled && (
          <div className="px-6 py-4 border-t border-slate-50 bg-slate-50">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-bold text-slate-400">Ovoz balandligi</span>
              <span className="text-xs font-bold text-emerald-600">{Math.round(settings.voiceVolume * 100)}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              value={settings.voiceVolume}
              onChange={(e) => handleVolume(e.target.value)}
              className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>
        )}

        <SettingToggle 
          icon={<Share2 className="text-blue-500" />} 
          label="Yaqinlarga hisobot yuborish" 
          active={settings.notifyFamily} 
          onToggle={() => toggle('notifyFamily')} 
        />

        <SettingToggle 
          icon={<Activity className="text-rose-500" />} 
          label="Harakatsizlik nazorati" 
          active={settings.inactivityAlert} 
          onToggle={() => toggle('inactivityAlert')} 
        />
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Ilova haqida</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-slate-600">
            <div className="p-3 bg-slate-50 rounded-xl"><ShieldCheck size={20} /></div>
            <span className="font-bold">Xavfsizlik kafolatlangan</span>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <div className="p-3 bg-slate-50 rounded-xl"><Info size={20} /></div>
            <span className="font-bold">Versiya 2.1.0 (Nurli)</span>
          </div>
        </div>
      </div>

      <button className="w-full py-5 text-rose-500 font-bold bg-white rounded-3xl border border-slate-100 active:bg-rose-50 transition-colors">
        Tizimdan chiqish
      </button>
    </div>
  );
};

const SettingToggle = ({ icon, label, active, onToggle }: { icon: React.ReactNode, label: string, active: boolean, onToggle: () => void }) => (
  <div className="flex items-center justify-between p-6 border-b border-slate-50 last:border-0">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
      <span className="text-lg font-bold text-slate-700">{label}</span>
    </div>
    <button 
      onClick={onToggle}
      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
        active ? 'bg-emerald-500' : 'bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
          active ? 'translate-x-7' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);

export default SettingsPanel;
