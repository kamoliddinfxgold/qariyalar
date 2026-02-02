
import React from 'react';
import { LogEntry } from '../types';
import { CheckCircle, XCircle, AlertTriangle, Heart } from 'lucide-react';

interface FamilyFeedProps {
  logs: LogEntry[];
}

const FamilyFeed: React.FC<FamilyFeedProps> = ({ logs }) => {
  const getStatusIcon = (status: LogEntry['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle className="text-emerald-500" />;
      case 'skipped': return <XCircle className="text-slate-300" />;
      case 'sos': return <AlertTriangle className="text-rose-500 animate-pulse" />;
      case 'mood': return <Heart className="text-rose-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800 px-2">Yaqinlar nazorati</h2>
      
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-100 rounded-full"></div>
        
        <div className="space-y-6 relative z-10">
          {logs.length === 0 ? (
            <div className="py-20 text-center ml-12">
              <p className="text-slate-400">Bugun hech qanday harakat qayd etilmadi.</p>
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="flex gap-4 items-start ml-2">
                <div className={`p-2 rounded-full bg-white border-2 border-slate-100 z-10`}>
                  {getStatusIcon(log.status)}
                </div>
                <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <p className={`font-bold ${log.status === 'sos' ? 'text-rose-600' : 'text-slate-800'}`}>
                      {log.action}
                    </p>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs">
                    {log.status === 'sos' ? 'Yaqinlaringizga bildirishnoma yuborildi' : 'Muvaffaqiyatli bajarildi'}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FamilyFeed;
