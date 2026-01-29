
import React, { useState, useEffect } from 'react';
import { Evidence } from '../types';
import { FileText, Image as ImageIcon, Search, Download, Filter, Camera, ShieldCheck, Clock, MapPin, X, Plus } from 'lucide-react';

interface Props {
  isDarkMode?: boolean;
}

const EvidenceRepository: React.FC<Props> = ({ isDarkMode }) => {
  const [evidence, setEvidence] = useState<Evidence[]>(() => {
    const saved = localStorage.getItem('sitra_evidence');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'EV-001',
        url: 'https://images.unsplash.com/photo-1590682680395-03ad7e0b8631?auto=format&fit=crop&w=800&q=80',
        fileName: 'inspeccion_agua_pozo.jpg',
        fileType: 'image',
        timestamp: '2024-11-10T14:30:00Z',
        uploadedBy: 'Inspector_01',
        gps: { lat: 19.4320, lng: -99.1330 },
        tags: ['Agua', 'HU-001', 'Pozo']
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sitra_evidence', JSON.stringify(evidence));
  }, [evidence]);

  const handleCapture = () => {
    // Simulación de captura de cámara
    const newEv: Evidence = {
      id: `EV-${Math.floor(Math.random() * 10000)}`,
      url: `https://images.unsplash.com/photo-1590682680395-03ad7e0b8631?auto=format&fit=crop&w=800&q=${Math.floor(Math.random() * 50) + 50}`,
      fileName: `captura_campo_${Date.now()}.jpg`,
      fileType: 'image',
      timestamp: new Date().toISOString(),
      uploadedBy: 'Operador_Actual',
      gps: { lat: 19.4326, lng: -99.1332 },
      tags: ['Captura Directa', 'Campo']
    };
    setEvidence([newEv, ...evidence]);
  };

  return (
    <div className={`p-4 md:p-8 space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto pb-24 ${isDarkMode ? 'text-white' : ''}`}>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-[40px] border shadow-sm ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div>
          <h2 className={`text-2xl font-black uppercase tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Archivo de Evidencias</h2>
          <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Cadena de Custodia Digital FSMA/PSR</p>
        </div>
        <button 
          onClick={handleCapture}
          className={`flex items-center justify-center space-x-2 px-8 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
            isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
          }`}
        >
          <Camera size={20} />
          <span>Capturar Foto en Campo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {evidence.map(ev => (
          <div key={ev.id} className={`border rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all group ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`aspect-square relative overflow-hidden flex items-center justify-center ${isDarkMode ? 'bg-black' : 'bg-slate-100'}`}>
              {ev.fileType === 'image' ? (
                <img src={ev.url} alt={ev.fileName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              ) : (
                <FileText size={48} className={isDarkMode ? 'text-slate-800' : 'text-slate-300'} />
              )}
              <div className={`absolute top-4 left-4 px-2 py-1 backdrop-blur rounded-lg text-[8px] font-mono text-white tracking-widest ${isDarkMode ? 'bg-black/60 border border-slate-800' : 'bg-slate-900/80'}`}>
                {ev.id}
              </div>
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button className={`p-3 rounded-2xl shadow-xl hover:scale-110 transition-transform ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}`}>
                  <Download size={18} />
                </button>
                <button className={`p-3 rounded-2xl shadow-xl hover:scale-110 transition-transform ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}`}>
                  <Plus size={18} />
                </button>
              </div>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-black uppercase truncate pr-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{ev.fileName}</span>
                <ShieldCheck size={16} className="text-green-500 shrink-0" />
              </div>
              <div className="flex flex-col gap-2">
                <div className={`flex items-center text-[9px] font-bold uppercase tracking-tight ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <Clock size={12} className="mr-2" /> {new Date(ev.timestamp).toLocaleDateString()}
                </div>
                <div className={`flex items-center text-[9px] font-bold uppercase tracking-tight ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <MapPin size={12} className={`mr-2 ${isDarkMode ? 'text-green-500' : ''}`} /> {ev.gps.lat.toFixed(4)}, {ev.gps.lng.toFixed(4)}
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {ev.tags.map(tag => (
                  <span key={tag} className={`px-2 py-0.5 text-[8px] font-black uppercase rounded-lg border ${
                    isDarkMode ? 'bg-black text-slate-500 border-slate-800' : 'bg-slate-50 text-slate-400 border-slate-100'
                  }`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* FAB Placeholder for capture Dinámico */}
        <button 
          onClick={handleCapture}
          className={`aspect-square border-4 border-dashed rounded-[32px] p-8 flex flex-col items-center justify-center gap-4 group transition-all ${
            isDarkMode 
            ? 'bg-slate-900/30 border-slate-800 hover:border-green-500 hover:bg-green-900/10' 
            : 'bg-slate-50/10 border-slate-100 hover:border-blue-100 hover:bg-blue-50/30'
          }`}
        >
          <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
            isDarkMode ? 'bg-slate-800 text-slate-600 group-hover:bg-green-600 group-hover:text-white' : 'bg-slate-50 text-slate-300 group-hover:bg-blue-100 group-hover:text-blue-500'
          }`}>
            <Camera size={28} />
          </div>
          <p className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors ${
            isDarkMode ? 'text-slate-500 group-hover:text-green-500' : 'text-slate-400 group-hover:text-blue-600'
          }`}>Nueva Captura</p>
        </button>
      </div>
    </div>
  );
};

export default EvidenceRepository;
