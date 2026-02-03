
import React, { useState } from 'react';
import { PhoneCall, ShieldAlert } from 'lucide-react';

interface SOSButtonProps {
  onTrigger: () => void;
}

const SOSButton: React.FC<SOSButtonProps> = ({ onTrigger }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSOS = () => {
    onTrigger();
    setShowConfirm(true);
    setTimeout(() => setShowConfirm(false), 5000);
  };

  return (
    <div className="relative flex flex-col items-end">
      {showConfirm && (
        <div className="mb-4 bg-rose-600 text-white px-6 py-4 rounded-[2rem] shadow-2xl animate-bounce text-center font-bold flex items-center gap-3">
          <ShieldAlert /> Yaqinlarga xabar ketdi!
        </div>
      )}
      
      <button 
        onClick={handleSOS}
        className="w-24 h-24 rounded-full bg-rose-500 shadow-2xl shadow-rose-200 flex flex-col items-center justify-center text-white active:scale-90 active:bg-rose-700 transition-all border-4 border-white"
      >
        <div className="absolute inset-0 rounded-full animate-ping bg-rose-500 opacity-20"></div>
        <PhoneCall size={36} strokeWidth={3} />
        <span className="text-xs font-black uppercase mt-1 tracking-tighter">YORDAM</span>
      </button>
    </div>
  );
};

export default SOSButton;
