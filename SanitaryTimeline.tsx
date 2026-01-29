
import React from 'react';
import { SanitaryEvent } from '../types';
import { CheckCircle, Clock, AlertCircle, FileText, ChevronRight, MapPin, Search } from 'lucide-react';

interface Props {
  onNavigateToGIS?: (lat: number, lng: number) => void;
  isDarkMode?: boolean;
}

const SanitaryTimeline: React.FC<Props> = ({ onNavigateToGIS, isDarkMode }) => {
  const events: SanitaryEvent[] = [
    {
      id: 'EV-001',
      date: '2024-11-05',
      type: 'Análisis Lab',
      status: 'Cumple',
      responsible: 'Lab. Central Inocuidad',
      details: 'Calidad microbiológica del agua de riego dentro de parámetros PSR.',
      latitude: 19.4320,
      longitude: -99.1330
    },
    {
      id: 'EV-002',
      date: '2024-11-02',
      type: 'Fumigación',
      status: 'Cumple',
      responsible: 'P. Sánchez',
      details: 'Aplicación preventiva contra mosca del mango. Producto certificado EPA.',
      latitude: 19.4325,
      longitude: -99.1335
    },
    {
      id: 'EV-003',
      date: '2024-10-28',
      type: 'Inspección',
      status: 'No Cumple',
      responsible: 'Auditor FDA Interno',
      details: 'Detectado estancamiento de agua en sección A-14 tras lluvia intensa.',
      latitude: 19.4330,
      longitude: -99.1340
    }
  ];

  return (
    <div className={`max-w-5xl mx-auto p-6 space-y-8 animate-in slide-in-from-bottom-8 duration-500 pb-32 ${isDarkMode ? 'text-white' : ''}`}>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight">Línea de Tiempo Sanitaria</h2>
          <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Temporada de Exportación 2024-2025</p>
        </div>
        <div className="flex items-center gap-2">
          <button className={`px-4 py-2 border rounded-xl text-[10px] font-black uppercase transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800 hover:bg-slate-800' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>Filtrar</button>
          <button className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase text-white shadow-lg transition-all active:scale-95 ${isDarkMode ? 'bg-green-600' : 'bg-slate-900'}`}>Exportar Log</button>
        </div>
      </div>

      <div className="space-y-4">
        {events.map((event, idx) => (
          <div key={event.id} className="relative group">
            {idx !== events.length - 1 && (
              <div className={`absolute left-[26px] top-12 bottom-0 w-0.5 transition-colors ${isDarkMode ? 'bg-slate-800 group-hover:bg-green-900' : 'bg-slate-100 group-hover:bg-blue-100'}`}></div>
            )}
            
            <div className={`border rounded-[32px] p-6 flex flex-col md:flex-row gap-6 transition-all hover:scale-[1.01] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex-shrink-0">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${
                  event.status === 'Cumple' 
                  ? (isDarkMode ? 'bg-green-950/40 text-green-500' : 'bg-green-50 text-green-600') 
                  : (isDarkMode ? 'bg-red-950/40 text-red-500' : 'bg-red-50 text-red-600')
                }`}>
                  {event.status === 'Cumple' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className={`text-[9px] font-mono font-black px-2 py-0.5 rounded border ${isDarkMode ? 'bg-black border-slate-800 text-slate-500' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>{event.id}</span>
                    <h3 className="text-sm font-black uppercase tracking-tight">{event.type}</h3>
                  </div>
                  <div className={`flex items-center text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    <Clock size={12} className="mr-1.5" />
                    {new Date(event.date).toLocaleDateString('es-MX', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <p className={`text-xs leading-relaxed font-bold italic ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      "{event.details}"
                    </p>
                  </div>
                  
                  {event.latitude && (
                    <div 
                      onClick={(e) => { e.stopPropagation(); onNavigateToGIS?.(event.latitude!, event.longitude!); }}
                      className={`h-28 rounded-[24px] border border-dashed overflow-hidden relative group/map cursor-pointer transition-all active:scale-95 ${
                        isDarkMode ? 'bg-black border-slate-800 hover:border-green-600' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <div className={`absolute inset-0 opacity-10 ${isDarkMode ? 'invert' : ''}`} style={{backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                      <div className="absolute inset-0 flex items-center justify-center flex-col gap-1">
                        <div className="relative">
                           <div className={`absolute -inset-4 rounded-full animate-ping opacity-20 ${isDarkMode ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                           <MapPin size={24} className={isDarkMode ? 'text-green-500' : 'text-blue-600'} />
                        </div>
                        <span className={`text-[8px] font-black uppercase tracking-widest mt-2 ${isDarkMode ? 'text-green-500' : 'text-blue-600'}`}>Navegar a GIS</span>
                      </div>
                      <div className={`absolute bottom-2 right-3 text-[8px] font-mono ${isDarkMode ? 'text-slate-700' : 'text-slate-400'}`}>
                        {event.latitude}, {event.longitude}
                      </div>
                    </div>
                  )}
                </div>

                <div className={`flex items-center justify-between pt-4 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-50'}`}>
                  <div className={`flex items-center text-[9px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>
                    <span className="mr-2">Certificado por:</span>
                    <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>{event.responsible}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onNavigateToGIS?.(event.latitude!, event.longitude!); }}
                      className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-colors ${isDarkMode ? 'text-green-500 hover:text-green-400' : 'text-blue-600 hover:text-blue-700'}`}
                    >
                      <Search size={14} />
                      <span>Ubicación Exacta</span>
                    </button>
                    <ChevronRight size={16} className={`hidden sm:block transition-transform group-hover:translate-x-1 ${isDarkMode ? 'text-slate-700' : 'text-slate-300'}`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`p-8 rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center text-center ${
        isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-blue-50/30 border-blue-100'
      }`}>
        <FileText size={32} className={`mb-3 ${isDarkMode ? 'text-slate-800' : 'text-blue-200'}`} />
        <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${isDarkMode ? 'text-slate-600' : 'text-blue-400'}`}>Registros SHA-256 Verificados</p>
      </div>
    </div>
  );
};

export default SanitaryTimeline;
