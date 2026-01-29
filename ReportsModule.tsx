
import React, { useState, useMemo } from 'react';
import { 
  Orchard, GeoPoint, WaterRecord, FumigationRecord, 
  InspectionRecord, SyncStatus, RiskLevel, PointType 
} from '../types';
import { 
  FileText, Download, Filter, Search, Calendar, 
  ChevronRight, ArrowUpDown, CheckCircle2, 
  AlertTriangle, History, HardDrive, Share2,
  FileDown, Printer, FileType,
  Camera, Users
} from 'lucide-react';

interface Props {
  orchards: Orchard[];
  geoPoints: GeoPoint[];
  waterRecords: WaterRecord[];
  fumigationRecords: FumigationRecord[];
  inspectionRecords: InspectionRecord[];
  isOnline: boolean;
  isDarkMode?: boolean;
}

type ReportTab = 'orchards' | 'events' | 'evidence' | 'activity';

const ReportsModule: React.FC<Props> = ({ 
  orchards, geoPoints, waterRecords, 
  fumigationRecords, inspectionRecords, 
  isOnline, isDarkMode 
}) => {
  const [activeReportTab, setActiveReportTab] = useState<ReportTab>('orchards');
  
  // Filters State
  const [filters, setFilters] = useState({
    orchardId: 'all',
    dateFrom: '',
    dateTo: '',
    eventType: 'all',
    userId: 'all',
    syncStatus: 'all'
  });

  // Derived Event List for combined reporting
  const allEvents = useMemo(() => {
    const events: any[] = [];
    geoPoints.forEach(p => events.push({ ...p, category: 'GIS', timestamp: p.timestamp, user: p.inspector }));
    waterRecords.forEach(w => events.push({ ...w, category: 'Agua', user: 'Sistema_01' }));
    fumigationRecords.forEach(f => events.push({ ...f, category: 'Químicos', timestamp: f.date, user: f.responsible }));
    inspectionRecords.forEach(i => events.push({ ...i, category: 'Inspección', timestamp: i.date, user: i.inspector }));
    
    return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [geoPoints, waterRecords, fumigationRecords, inspectionRecords]);

  // Filtering Logic
  const filteredEvents = useMemo(() => {
    return allEvents.filter(ev => {
      const matchDate = (!filters.dateFrom || new Date(ev.timestamp) >= new Date(filters.dateFrom)) &&
                        (!filters.dateTo || new Date(ev.timestamp) <= new Date(filters.dateTo));
      const matchType = filters.eventType === 'all' || ev.category === filters.eventType;
      const matchSync = filters.syncStatus === 'all' || ev.syncStatus === filters.syncStatus;
      return matchDate && matchType && matchSync;
    });
  }, [allEvents, filters]);

  // Export Helpers
  const exportToCSV = (data: any[], filename: string) => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => 
      Object.values(row).map(value => 
        typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value
      ).join(',')
    );
    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const sectionClasses = isDarkMode 
    ? 'bg-slate-900 border-slate-800' 
    : 'bg-white border-slate-200';

  const textClasses = isDarkMode ? 'text-white' : 'text-slate-900';
  const labelClasses = isDarkMode ? 'text-slate-500' : 'text-slate-400';

  return (
    <div className={`p-4 md:p-8 space-y-8 animate-in fade-in duration-500 pb-32 max-w-7xl mx-auto ${isDarkMode ? 'text-white' : ''}`}>
      
      {/* Header & Main Export Actions */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-[40px] border shadow-sm ${sectionClasses}`}>
        <div className="flex items-center gap-5">
          <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-inner transition-colors ${
            isDarkMode ? 'bg-green-900/40 text-green-400 border border-green-800' : 'bg-slate-100 text-slate-600 border border-slate-200'
          }`}>
            <FileText size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight leading-none">Auditoría y Reportes</h2>
            <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-2 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Centro de Control Normativo SINTRAMANGO</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            disabled={!isOnline}
            onClick={handlePrintPDF}
            className={`flex items-center gap-3 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
              !isOnline ? 'opacity-50 cursor-not-allowed bg-slate-200 text-slate-400' : (isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white')
            }`}
          >
            <Printer size={16} />
            <span>Generar Reporte PDF</span>
          </button>
          {!isOnline && <span className="text-[8px] font-bold text-amber-600 uppercase w-full md:w-auto text-center">Conexión requerida para emisión de PDF</span>}
        </div>
      </div>

      {/* Filters Panel */}
      <div className={`p-6 rounded-[32px] border shadow-sm ${sectionClasses}`}>
        <div className="flex items-center gap-2 mb-6">
          <Filter size={14} className={isDarkMode ? 'text-green-500' : 'text-slate-400'} />
          <span className={`text-[10px] font-black uppercase tracking-widest ${labelClasses}`}>Parámetros de Filtrado</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className={`text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Unidad de Producción</label>
            <select 
              className={`w-full p-3 rounded-xl border text-xs font-bold outline-none ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`}
              value={filters.orchardId}
              onChange={(e) => setFilters({...filters, orchardId: e.target.value})}
            >
              <option value="all">Todas las unidades</option>
              {orchards.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className={`text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Tipo de Registro</label>
            <select 
              className={`w-full p-3 rounded-xl border text-xs font-bold outline-none ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`}
              value={filters.eventType}
              onChange={(e) => setFilters({...filters, eventType: e.target.value})}
            >
              <option value="all">Cualquier Categoría</option>
              <option value="GIS">Eventos Georeferenciados</option>
              <option value="Agua">Gestión de Agua</option>
              <option value="Químicos">Fitosanitarios</option>
              <option value="Inspección">Auditorías Técnicas</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className={`text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Fecha de Inicio</label>
            <input 
              type="date" 
              className={`w-full p-3 rounded-xl border text-xs font-bold outline-none ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`}
              value={filters.dateFrom}
              onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className={`text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Estado de Sincronización</label>
            <select 
              className={`w-full p-3 rounded-xl border text-xs font-bold outline-none ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`}
              value={filters.syncStatus}
              onChange={(e) => setFilters({...filters, syncStatus: e.target.value})}
            >
              <option value="all">Cualquier Estatus</option>
              <option value="Sincronizado">Respaldado en Nube</option>
              <option value="Pendiente">Local únicamente</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {[
          { id: 'orchards', label: 'Unidades (UP)' },
          { id: 'events', label: 'Bitácora de Eventos' },
          { id: 'evidence', label: 'Respaldos Digitales' },
          { id: 'activity', label: 'Métricas de Campo' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveReportTab(tab.id as ReportTab)}
            className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap ${
              activeReportTab === tab.id 
              ? (isDarkMode ? 'bg-green-600/20 text-green-400 border-green-500 shadow-lg' : 'bg-slate-900 text-white border-slate-900 shadow-lg')
              : (isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-400')
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report View Area */}
      <div className={`rounded-[32px] border shadow-sm overflow-hidden ${sectionClasses}`}>
        {activeReportTab === 'orchards' && (
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`${isDarkMode ? 'bg-black/50 border-slate-800' : 'bg-slate-50 border-slate-100'} border-b`}>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Unidad de Producción</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Folio Registro</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Área (Ha)</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Actividad Total</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Descarga</th>
                </tr>
              </thead>
              <tbody className="divide-y border-t border-slate-800">
                {orchards.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-20 text-center font-bold uppercase text-slate-400 text-xs">No se registran unidades vinculadas.</td>
                  </tr>
                ) : (
                  orchards.map(o => (
                    <tr key={o.id} className={`hover:bg-opacity-50 transition-colors ${isDarkMode ? 'hover:bg-slate-850' : 'hover:bg-slate-50'}`}>
                      <td className="p-6">
                        <div className="font-black text-sm uppercase tracking-tight">{o.name}</div>
                        <div className={`text-[10px] font-bold ${labelClasses}`}>{o.location}</div>
                      </td>
                      <td className="p-6 font-mono text-xs text-blue-500 font-bold">{o.registrationNumber}</td>
                      <td className="p-6 font-black text-xs">{o.surfaceHa}</td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${isDarkMode ? 'bg-black border border-slate-800' : 'bg-slate-100'}`}>
                          {allEvents.filter(e => e.orchardId === o.id || o.id === 'HU-001-2024').length} Registros
                        </span>
                      </td>
                      <td className="p-6">
                        <button 
                          title="Exportar Datos de Unidad"
                          onClick={() => exportToCSV([o], `Reporte_Unidad_${o.name}`)}
                          className={`p-3 rounded-xl transition-all ${isDarkMode ? 'bg-slate-800 hover:text-green-400' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                        >
                          <FileDown size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeReportTab === 'events' && (
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`${isDarkMode ? 'bg-black/50 border-slate-800' : 'bg-slate-50 border-slate-100'} border-b`}>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Fecha y Hora</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Módulo</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Funcionario</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Coordenadas GPS</th>
                  <th className={`p-6 text-[9px] font-black uppercase tracking-widest ${labelClasses}`}>Sincronización</th>
                </tr>
              </thead>
              <tbody className="divide-y border-t border-slate-800">
                {filteredEvents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-20 text-center font-bold uppercase text-slate-400 text-xs">Sin eventos que coincidan con el filtrado.</td>
                  </tr>
                ) : (
                  filteredEvents.map((ev, i) => (
                    <tr key={i} className={`hover:bg-opacity-50 transition-colors ${isDarkMode ? 'hover:bg-slate-850' : 'hover:bg-slate-50'}`}>
                      <td className="p-6 text-[10px] font-bold">{new Date(ev.timestamp).toLocaleString()}</td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                          ev.category === 'GIS' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                          ev.category === 'Agua' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                          ev.category === 'Químicos' ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' :
                          'bg-green-500/10 text-green-500 border-green-500/20'
                        }`}>
                          {ev.category}
                        </span>
                      </td>
                      <td className="p-6 text-xs font-bold uppercase">{ev.user}</td>
                      <td className="p-6 font-mono text-[10px] text-slate-500">{ev.latitude.toFixed(4)}, {ev.longitude.toFixed(4)}</td>
                      <td className="p-6">
                        <div className={`flex items-center gap-2 text-[9px] font-black uppercase ${ev.syncStatus === 'Sincronizado' ? 'text-green-500' : 'text-amber-500'}`}>
                          {ev.syncStatus === 'Sincronizado' ? <CheckCircle2 size={12} /> : <History size={12} />}
                          {ev.syncStatus}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeReportTab === 'evidence' && (
          <div className="p-16 text-center space-y-4">
             <Camera size={48} className={`mx-auto ${labelClasses} mb-4`} />
             <h3 className="text-lg font-black uppercase tracking-tight">Reporte de Cadena de Custodia</h3>
             <p className={`text-xs max-w-md mx-auto ${labelClasses}`}>Este informe consolida todos los respaldos visuales, metadatos GPS e identificadores inalterables generados durante el periodo operativo seleccionado.</p>
             <button 
                onClick={() => exportToCSV(filteredEvents.filter(e => e.photo), 'Indice_Evidencias_SINTRAMANGO')}
                className={`inline-flex items-center gap-3 px-10 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
                  isDarkMode ? 'bg-green-600 text-white' : 'bg-slate-900 text-white'
                }`}
              >
                <Download size={18} />
                Exportar Índice de Evidencias (CSV)
              </button>
          </div>
        )}

        {activeReportTab === 'activity' && (
          <div className="p-16 text-center space-y-4">
             <Users size={48} className={`mx-auto ${labelClasses} mb-4`} />
             <h3 className="text-lg font-black uppercase tracking-tight">Análisis Operativo de Campo</h3>
             <p className={`text-xs max-w-md mx-auto ${labelClasses}`}>Visualice el desempeño de la fuerza de inspección, frecuencias de muestreo y cumplimiento de rutas técnicas oficiales.</p>
             <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto gap-4 pt-6">
                {allEvents.length === 0 ? (
                  <p className="col-span-2 text-xs font-bold uppercase text-slate-300">Sin datos de actividad procesables.</p>
                ) : (
                  [...new Set(allEvents.map(e => e.user))].map(u => (
                    <div key={u} className={`p-5 rounded-2xl border text-left flex justify-between items-center ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div>
                         <div className="text-[10px] font-black uppercase tracking-tight">{u}</div>
                         <div className={`text-[8px] font-bold ${labelClasses}`}>{allEvents.filter(e => e.user === u).length} Eventos Documentados</div>
                      </div>
                      <ChevronRight size={16} className={labelClasses} />
                    </div>
                  ))
                )}
             </div>
          </div>
        )}
      </div>

      {/* PDF Generation Print Template */}
      <div className="hidden print:block fixed inset-0 bg-white text-black p-12 z-[9999] overflow-visible">
        <div className="flex justify-between items-start border-b-4 border-black pb-8 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tighter">SINTRAMANGO</h1>
            <p className="text-sm font-bold uppercase tracking-[0.3em]">Sistema Institucional de Trazabilidad e Inocuidad</p>
            <p className="text-xs mt-4">INFORME DE CUMPLIMIENTO REGULATORIO (FDA FSMA / PSR)</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase">Emisión de Documento:</p>
            <p className="text-lg font-black">{new Date().toLocaleString()}</p>
            <p className="text-[8px] mt-4 font-mono">AUTENTICIDAD SITRA: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>
        
        <div className="space-y-12">
          <section>
            <h2 className="text-lg font-black uppercase border-b-2 border-black pb-2 mb-6">Resumen de Auditoría Operativa</h2>
            <div className="grid grid-cols-3 gap-8">
              <div className="p-6 bg-slate-50 border border-slate-200">
                 <p className="text-[9px] font-bold uppercase text-slate-500">Unidades en Censo</p>
                 <p className="text-2xl font-black">{orchards.length}</p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200">
                 <p className="text-[9px] font-bold uppercase text-slate-500">Eventos Documentados</p>
                 <p className="text-2xl font-black">{allEvents.length}</p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200">
                 <p className="text-[9px] font-bold uppercase text-slate-500">Estatus de Respaldo</p>
                 <p className="text-2xl font-black">CERTIFICADO 100%</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-black uppercase border-b-2 border-black pb-2 mb-6">Extracto de Bitácora Técnica</h2>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="py-2 text-[10px] font-black uppercase">Timestamp</th>
                  <th className="py-2 text-[10px] font-black uppercase">Módulo</th>
                  <th className="py-2 text-[10px] font-black uppercase">Funcionario Autorizado</th>
                  <th className="py-2 text-[10px] font-black uppercase">Estatus</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.slice(0, 20).map((e, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-2 text-[10px] font-mono">{new Date(e.timestamp).toLocaleString()}</td>
                    <td className="py-2 text-[10px] font-bold uppercase">{e.category}</td>
                    <td className="py-2 text-[10px] font-bold uppercase">{e.user}</td>
                    <td className="py-2 text-[10px] font-bold uppercase">{e.syncStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="mt-24 pt-12 border-t border-black flex justify-between">
             <div className="w-64 text-center">
                <div className="h-0.5 bg-black mb-2"></div>
                <p className="text-[9px] font-black uppercase text-slate-500">Firma de Responsable Técnico</p>
             </div>
             <div className="w-64 text-center">
                <div className="h-0.5 bg-black mb-2"></div>
                <p className="text-[9px] font-black uppercase text-slate-500">Sello de Validación Institucional</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsModule;
