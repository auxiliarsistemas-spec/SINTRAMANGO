
import React from 'react';
import { Orchard } from '../types';
// Added ShieldCheck to the imports from lucide-react
import { FileText, Download, CheckCircle, AlertTriangle, ExternalLink, ShieldCheck } from 'lucide-react';

interface Props {
  orchards: Orchard[];
}

const FDAReports: React.FC<Props> = ({ orchards }) => {
  const reportTypes = [
    { title: 'Reporte Estacional de Inocuidad', code: 'FDA-PSR-2024', status: 'Listo' },
    { title: 'Trazabilidad de Agroquímicos', code: 'FSMA-LOG-P1', status: 'Listo' },
    { title: 'Análisis de Riesgos Microbiológicos', code: 'HACCP-M-V1', status: 'En Proceso' },
    { title: 'Manejo de Agua y Riego', code: 'AGUA-01-TRACE', status: 'Listo' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
            <FileText size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Centro de Reportes Regulatorios</h2>
            <p className="text-sm text-slate-500 mt-1 uppercase tracking-widest font-medium">Exportación Mango Fresco a Estados Unidos (FSMA/PSR)</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest flex items-center hover:bg-slate-800 transition-all shadow-md">
            <Download size={16} className="mr-2" />
            Exportar Todos (CSV)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded">
                {report.code}
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                report.status === 'Listo' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {report.status}
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-800 uppercase mb-2">{report.title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              Compilado automático de evidencias, registros fotográficos y auditorías para cumplimiento del Produce Safety Rule.
            </p>
            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <button className="flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:underline">
                <ExternalLink size={12} className="mr-1" />
                Vista Previa
              </button>
              <button className="flex items-center text-[10px] font-bold text-slate-800 uppercase tracking-widest hover:underline">
                <Download size={12} className="mr-1" />
                Descargar PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-xl shadow-inner relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="text-green-400" size={24} />
            <h3 className="text-lg font-bold uppercase tracking-tight">Estatus de Auditoría FDA</h3>
          </div>
          <p className="text-sm text-slate-300 max-w-2xl mb-8">
            El sistema ha validado los últimos 90 días de operación. No se han detectado desviaciones críticas en los módulos de agua y fumigación. El historial está disponible para inspectores certificados.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Última Revisión</p>
              <p className="text-sm font-bold">14 Oct 2024</p>
            </div>
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Inspector</p>
              <p className="text-sm font-bold">A. RAMÍREZ</p>
            </div>
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Nivel Cumplimiento</p>
              <p className="text-sm font-bold text-green-400">ÓPTIMO (98.2%)</p>
            </div>
          </div>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
          <ShieldCheck size={200} />
        </div>
      </div>
    </div>
  );
};

export default FDAReports;
