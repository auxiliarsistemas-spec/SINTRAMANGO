
import React from 'react';
import { SanitaryCase, RiskLevel } from '../types';
import { AlertTriangle, CheckCircle2, Briefcase, ChevronRight, Clock, MessageSquare } from 'lucide-react';

const SanitaryCases: React.FC = () => {
  const cases: SanitaryCase[] = [
    {
      id: 'CASE-2024-001',
      title: 'Desviación de Calidad en Fuente de Agua A-1',
      status: 'En Resolución',
      priority: RiskLevel.CRITICAL,
      openingDate: '2024-11-05',
      description: 'Detección de coliformes fecales por encima del límite PSR en pozo profundo tras evento pluvial.',
      eventIds: ['EV-001', 'EV-005']
    },
    {
      id: 'CASE-2024-002',
      title: 'Incidente de Intrusión de Fauna Silvestre',
      status: 'Cerrado',
      priority: RiskLevel.MEDIUM,
      openingDate: '2024-10-15',
      closingDate: '2024-10-20',
      description: 'Detección de huellas de ganado en zona de recolección. Reforzamiento de cerco perimetral realizado.',
      eventIds: ['EV-012'],
      resolutionNotes: 'Cerco reparado. Supervisión diaria incrementada por 15 días sin nuevos hallazgos.'
    }
  ];

  const getPriorityStyles = (p: RiskLevel) => {
    switch (p) {
      case RiskLevel.CRITICAL: return 'bg-red-50 border-red-200 text-red-700';
      case RiskLevel.HIGH: return 'bg-orange-50 border-orange-200 text-orange-700';
      default: return 'bg-blue-50 border-blue-200 text-blue-700';
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
      <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-slate-100 text-slate-600 rounded-xl">
            <Briefcase size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Expedientes Sanitarios (CAPA)</h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Gestión de Acciones Correctivas y Preventivas</p>
          </div>
        </div>
        <button className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-md">
          Aperturar Nuevo Caso
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {cases.map(c => (
          <div key={c.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all group">
            <div className="flex flex-col md:flex-row">
              <div className={`md:w-1 text-center ${c.status === 'Cerrado' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
              <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      {c.id}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${getPriorityStyles(c.priority)}`}>
                      Prioridad: {c.priority}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight group-hover:text-blue-700 transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">{c.description}</p>
                  
                  <div className="flex items-center space-x-6 pt-2">
                    <div className="flex items-center text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      <Clock size={12} className="mr-1.5" /> Apertura: {c.openingDate}
                    </div>
                    {c.closingDate && (
                      <div className="flex items-center text-[9px] font-bold text-green-600 uppercase tracking-widest">
                        <CheckCircle2 size={12} className="mr-1.5" /> Cierre: {c.closingDate}
                      </div>
                    )}
                    <div className="flex items-center text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      <MessageSquare size={12} className="mr-1.5" /> {c.eventIds.length} Eventos Relacionados
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-3 min-w-[140px]">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                    c.status === 'Cerrado' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {c.status}
                  </span>
                  <button className="flex items-center space-x-2 text-xs font-bold text-slate-800 uppercase tracking-widest hover:underline group">
                    <span>Ver Expediente</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SanitaryCases;
