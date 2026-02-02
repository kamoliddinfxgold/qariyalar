
import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';

interface SOSButtonProps {
  onTrigger: () => void;
}

const SOSButton: React.FC<SOSButtonProps> = ({ onTrigger }) => {
  const [isPressing, setIsPressing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSOS = () => {
    onTrigger();
    setShowConfirm(true);
    setTimeout(() => setShowConfirm(false), 3000);
  };

  return (
    <div className="relative">
      {showConfirm && (
        <div className="absolute bottom-full right-0 mb-4 w-64 bg-rose-600 text-white p-4 rounded-2xl shadow-xl animate-bounce text-center font-bold">
          Xabar yuborildi! Yordam kelmoqda.
        </div>
      )}
      
      <button 
        onMouseDown={() => setIsPressing(true)}
        onMouseUp={() => setIsPressing(false)}
        onTouchStart={() => setIsPressing(true)}
        onTouchEnd={() => setIsPressing(false)}
        onClick={handleSOS}
        className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 ${
          isPressing ? 'bg-rose-700 scale-110' : 'bg-rose-500'
        }`}
      >
        <div className="absolute inset-0 rounded-full animate-ping bg-rose-500 opacity-20"></div>
        <div className="flex flex-col items-center text-white">
          <PhoneCall size={32} />
          <span className="text-[10px] font-black tracking-tighter uppercase mt-1">SOS</span>
        </div>
      </button>
    </div>
  );
};

export default SOSButton;
