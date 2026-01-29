
import React from 'react';
import { AuditEntry } from '../types';
import { History, Clock, User, ShieldCheck } from 'lucide-react';

interface Props {
  logs: AuditEntry[];
}

const AuditLog: React.FC<Props> = ({ logs }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center space-x-2 text-slate-800 mb-1">
          <History size={18} />
          <h2 className="text-sm font-bold uppercase tracking-tight">Bitácora Auditoría</h2>
        </div>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Historial inalterable (Blockchain Ready)</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {logs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xs text-slate-400 uppercase font-bold">Sin actividad registrada</p>
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="relative pl-6 border-l-2 border-slate-100 pb-2">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center">
                <div className="w-1 h-1 bg-slate-400 rounded-full" />
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter bg-blue-50 px-1.5 py-0.5 rounded">
                    {log.module}
                  </span>
                  <div className="flex items-center text-[9px] text-slate-400 font-mono">
                    <Clock size={10} className="mr-1" />
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <p className="text-[11px] font-bold text-slate-800 leading-tight">
                  {log.action}: {log.details}
                </p>
                <div className="flex items-center space-x-3 mt-1 opacity-60">
                  <div className="flex items-center text-[9px] font-bold text-slate-500 uppercase">
                    <User size={10} className="mr-1" />
                    {log.user}
                  </div>
                  <div className="flex items-center text-[9px] font-bold text-slate-500 uppercase">
                    <ShieldCheck size={10} className="mr-1" />
                    VERIFICADO
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 bg-slate-900 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">
        ID Sesión: SITRA-092-2024
      </div>
    </div>
  );
};

export default AuditLog;
