
import React from 'react';
import { Orchard, OrchardStatus } from '../types';
import { Plus, Search, Filter, Map, ChevronRight, User, Hash, Info, FileText, CloudSync } from 'lucide-react';

interface Props {
  orchards: Orchard[];
  onAdd: () => void;
  onSelect: (id: string) => void;
  activeId: string;
  isDarkMode?: boolean;
}

const OrchardList: React.FC<Props> = ({ orchards, onAdd, onSelect, activeId, isDarkMode }) => {
  return (
    <div className={`p-4 md:p-8 space-y-6 animate-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-24 ${isDarkMode ? 'text-white' : ''}`}>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-[32px] border shadow-sm ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div>
          <h2 className={`text-xl font-black uppercase tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Directorio de Unidades</h2>
          <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Gestión de Unidades de Producción (UP) Certificadas SINTRAMANGO</p>
        </div>
        <button 
          onClick={onAdd}
          className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
            isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20' : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <Plus size={18} />
          <span>Registrar Unidad</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {orchards.length === 0 ? (
          <div className="col-span-1 md:col-span-2 py-20 text-center border-4 border-dashed border-slate-100 rounded-[40px]">
             <FileText size={48} className="mx-auto text-slate-200 mb-4" />
             <p className="text-sm font-bold uppercase tracking-widest text-slate-400">No existen unidades vinculadas a su perfil funcionario.</p>
             <p className="text-[10px] uppercase text-slate-300 mt-2">Comience registrando una nueva Unidad de Producción (UP).</p>
          </div>
        ) : (
          orchards.map((orchard) => (
            <div 
              key={orchard.id} 
              onClick={() => onSelect(orchard.id)}
              className={`relative p-6 rounded-[32px] border transition-all cursor-pointer group flex flex-col gap-4 ${
                activeId === orchard.id 
                  ? (isDarkMode ? 'bg-green-600 border-green-500 text-white shadow-2xl shadow-green-600/30 ring-4 ring-green-600/10 scale-[1.02]' : 'bg-blue-600 border-blue-700 text-white shadow-2xl shadow-blue-600/30 ring-4 ring-blue-500/10 scale-[1.02]')
                  : (isDarkMode ? 'bg-slate-900 border-slate-800 text-white hover:border-green-500 shadow-lg' : 'bg-white border-slate-200 text-slate-900 hover:border-blue-300 shadow-sm')
              }`}
            >
              {activeId === orchard.id && (
                <div className="absolute top-4 right-6 bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                  <span className="text-[8px] font-black uppercase tracking-widest">En Operación</span>
                </div>
              )}
              
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <FileText size={14} className={activeId === orchard.id ? 'text-white/80' : (isDarkMode ? 'text-green-500' : 'text-slate-400')} />
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${
                      activeId === orchard.id ? 'text-white/80' : (isDarkMode ? 'text-slate-400' : 'text-slate-500')
                    }`}>
                      Folio: {orchard.registrationNumber || orchard.id}
                    </span>
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tighter mt-1 leading-none">{orchard.name}</h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-2">
                <div className={`p-3 rounded-2xl flex items-center gap-3 ${activeId === orchard.id ? 'bg-white/10' : (isDarkMode ? 'bg-black/40' : 'bg-slate-50')}`}>
                  <User size={16} className={activeId === orchard.id ? 'text-white/80' : (isDarkMode ? 'text-green-500' : 'text-slate-400')} />
                  <div className="flex flex-col">
                    <span className={`text-[8px] font-black uppercase tracking-widest ${activeId === orchard.id ? 'text-white/60' : 'text-slate-500'}`}>Responsable</span>
                    <span className={`text-[10px] font-bold truncate uppercase ${activeId === orchard.id ? 'text-white' : ''}`}>{orchard.owner || 'No asignado'}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-2xl flex items-center gap-3 ${activeId === orchard.id ? 'bg-white/10' : (isDarkMode ? 'bg-black/40' : 'bg-slate-50')}`}>
                  <Hash size={16} className={activeId === orchard.id ? 'text-white/80' : (isDarkMode ? 'text-green-500' : 'text-slate-400')} />
                  <div className="flex flex-col">
                    <span className={`text-[8px] font-black uppercase tracking-widest ${activeId === orchard.id ? 'text-white/60' : 'text-slate-500'}`}>Fenología</span>
                    <span className={`text-[10px] font-bold truncate uppercase ${activeId === orchard.id ? 'text-white' : ''}`}>{orchard.phenologicalStage || 'Pendiente'}</span>
                  </div>
                </div>
              </div>

              <div className={`flex items-center justify-between mt-auto pt-4 border-t ${activeId === orchard.id ? 'border-white/10' : (isDarkMode ? 'border-slate-800' : 'border-slate-50')}`}>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                  orchard.status === OrchardStatus.ACTIVE 
                    ? 'bg-green-500/20 text-green-200 border-green-500/30' 
                    : 'bg-red-500/20 text-red-200 border-red-500/30'
                }`}>
                  {orchard.status}
                </span>
                <div className="flex items-center gap-2">
                   <button title="Ver Ficha Técnica" className={`p-2 rounded-xl transition-colors ${activeId === orchard.id ? 'hover:bg-white/20' : (isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-400')}`}>
                      <Info size={18} />
                   </button>
                   <button title="Ubicación GIS" className={`p-2 rounded-xl transition-colors ${activeId === orchard.id ? 'hover:bg-white/20' : (isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-400')}`}>
                      <Map size={18} />
                   </button>
                </div>
              </div>
            </div>
          ))
        )}

        <button 
          onClick={onAdd}
          className={`border-4 border-dashed rounded-[32px] p-8 flex flex-col items-center justify-center gap-4 group transition-all min-h-[220px] ${
            isDarkMode 
            ? 'border-slate-800 bg-slate-900/30 hover:border-green-500 hover:bg-green-900/10' 
            : 'border-slate-100 bg-slate-50/10 hover:border-blue-100 hover:bg-blue-50/30'
          }`}
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
            isDarkMode ? 'bg-slate-800 text-slate-600 group-hover:bg-green-600 group-hover:text-white' : 'bg-slate-50 text-slate-300 group-hover:bg-blue-100 group-hover:text-blue-500'
          }`}>
            <Plus size={32} />
          </div>
          <p className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${
            isDarkMode ? 'text-slate-500 group-hover:text-green-500' : 'text-slate-400 group-hover:text-blue-600'
          }`}>Alta de Unidad</p>
        </button>
      </div>

      <div className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-widest px-2 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
        <span>Censo Operativo: {orchards.length} unidades en SINTRAMANGO</span>
        <span className="flex items-center gap-2"> <CloudSync size={14} className={isDarkMode ? 'text-green-500' : ''} /> Datos Localizados</span>
      </div>
    </div>
  );
};

export default OrchardList;
