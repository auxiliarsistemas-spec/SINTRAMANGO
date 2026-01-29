
import React, { useState } from 'react';
import { Orchard } from '../types';
import { 
  ShieldCheck, MapPin, Droplets, Bug, 
  Camera, AlertTriangle, ChevronRight, 
  ClipboardList, UserPlus, FileText, Send, X
} from 'lucide-react';

interface Props {
  orchards: Orchard[];
  onQuickCapture: (tab: string) => void;
  isDarkMode?: boolean;
  isAdmin?: boolean;
  onCredentialRequest?: (name: string, reason: string) => void;
}

const Dashboard: React.FC<Props> = ({ orchards, onQuickCapture, isDarkMode, isAdmin, onCredentialRequest }) => {
  const activeOrchard = orchards[0];
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestForm, setRequestForm] = useState({ name: '', reason: '' });

  return (
    <div className={`p-6 space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto pb-24 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
      {/* Header Operativo */}
      <div className={`${isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-slate-900'} text-white p-8 rounded-[40px] shadow-2xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <ShieldCheck size={160} />
        </div>
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 ${isDarkMode ? 'bg-green-600' : 'bg-blue-600'} text-[10px] font-black uppercase rounded-full tracking-widest`}>SINTRAMANGO OFICIAL</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <MapPin size={10} /> Localizado GPS
            </span>
          </div>
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight leading-none">{activeOrchard.name}</h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Responsable: {activeOrchard.owner || 'No especificado'}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="px-4 py-2 bg-white/10 rounded-2xl border border-white/5 backdrop-blur-md">
              <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">Estatus Fenológico</p>
              <p className={`text-sm font-black ${isDarkMode ? 'text-green-400' : 'text-blue-400'} uppercase`}>{activeOrchard.phenologicalStage || 'Pendiente'}</p>
            </div>
            <div className="px-4 py-2 bg-white/10 rounded-2xl border border-white/5 backdrop-blur-md">
              <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">Cumplimiento Técnico</p>
              <p className="text-sm font-black text-green-400 uppercase">Óptimo (FDA FSMA)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { id: 'irrigation', label: 'Gestión Agua', icon: <Droplets />, color: isDarkMode ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-50 text-blue-600' },
          { id: 'fumigation', label: 'Bitácora Químicos', icon: <Bug />, color: isDarkMode ? 'bg-purple-900/40 text-purple-400' : 'bg-purple-50 text-purple-600' },
          { id: 'gis', label: 'Geovigilancia', icon: <MapPin />, color: isDarkMode ? 'bg-red-900/40 text-red-400' : 'bg-red-50 text-red-600' },
          { id: 'inspections', label: 'Inspecciones', icon: <ClipboardList />, color: isDarkMode ? 'bg-green-900/40 text-green-400' : 'bg-green-50 text-green-600' },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => onQuickCapture(btn.id)}
            className={`flex flex-col items-center justify-center gap-3 p-6 border rounded-[32px] transition-all active:scale-95 group ${
              isDarkMode ? 'bg-slate-900 border-slate-800 hover:border-green-500 hover:bg-slate-800 shadow-lg' : 'bg-white border-slate-200 hover:shadow-xl hover:scale-105 shadow-sm'
            }`}
          >
            <div className={`p-4 rounded-2xl transition-colors ${btn.color} ${isDarkMode ? 'group-hover:bg-green-500 group-hover:text-white' : 'group-hover:bg-slate-900 group-hover:text-white'}`}>
              {React.cloneElement(btn.icon as React.ReactElement<{ size?: number }>, { size: 24 })}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{btn.label}</span>
          </button>
        ))}
      </div>

      {!isAdmin && (
        <button 
          onClick={() => setShowRequestModal(true)}
          className={`w-full p-8 rounded-[40px] border flex items-center justify-between group transition-all ${isDarkMode ? 'bg-slate-900/40 border-slate-800 hover:border-green-600' : 'bg-blue-50 border-blue-100 hover:bg-blue-100'}`}
        >
          <div className="flex items-center gap-6 text-left">
            <div className="w-16 h-16 bg-blue-600 rounded-[24px] flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform">
              <UserPlus size={24} />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase">Solicitar Nueva Credencial SITRA</h3>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Procedimiento de acceso sujeto a validación administrativa</p>
            </div>
          </div>
          <ChevronRight size={24} className="text-slate-300 group-hover:translate-x-2 transition-transform" />
        </button>
      )}

      {showRequestModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className={`w-full max-w-md rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in duration-300 ${isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-white'}`}>
              <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <UserPlus size={20} className="text-blue-400" />
                  <h3 className="text-lg font-black uppercase tracking-tighter">Formulario de Solicitud</h3>
                </div>
                <button onClick={() => setShowRequestModal(false)}><X className="text-slate-500" /></button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nombre del Inspector / Operador</label>
                  <input 
                    type="text"
                    className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-100'}`}
                    placeholder="Ej. Ing. Juan Morales"
                    value={requestForm.name}
                    onChange={e => setRequestForm({...requestForm, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Justificación Técnica</label>
                  <textarea 
                    className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm min-h-[100px] ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-100'}`}
                    placeholder="Especifique el motivo de la solicitud de acceso..."
                    value={requestForm.reason}
                    onChange={e => setRequestForm({...requestForm, reason: e.target.value})}
                  />
                </div>
                <button 
                  onClick={() => {
                    onCredentialRequest?.(requestForm.name, requestForm.reason);
                    setShowRequestModal(false);
                    setRequestForm({ name: '', reason: '' });
                  }}
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3"
                >
                  <Send size={16} /> Emitir Solicitud Formal
                </button>
              </div>
           </div>
        </div>
      )}

      <div className={`p-8 rounded-[40px] border shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <h3 className={`text-xs font-black uppercase tracking-widest mb-6 ${isDarkMode ? 'text-green-500' : 'text-slate-400'}`}>Alertas de Vigilancia Sanitaria</h3>
        <div className="space-y-4">
          <div className={`flex items-center justify-between p-5 rounded-[28px] border group cursor-pointer transition-all ${
            isDarkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-750' : 'bg-blue-50 border-blue-100 hover:bg-blue-100'
          }`}>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 text-white rounded-2xl flex items-center justify-center shadow-lg ${isDarkMode ? 'bg-green-600 shadow-green-900/20' : 'bg-blue-500 shadow-blue-500/20'}`}>
                <ClipboardList size={20} />
              </div>
              <div>
                <p className={`text-[11px] font-black uppercase ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Actualizar Estatus Fenológico</p>
                <p className={`text-[9px] font-bold uppercase tracking-widest mt-1 ${isDarkMode ? 'text-green-500' : 'text-blue-600'}`}>Siguiente revisión técnica programada en 7 días</p>
              </div>
            </div>
            <ChevronRight size={18} className={`${isDarkMode ? 'text-green-500' : 'text-blue-300'} group-hover:translate-x-1 transition-transform`} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
