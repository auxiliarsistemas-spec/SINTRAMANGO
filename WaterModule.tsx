import React, { useState, useRef } from 'react';
import { Droplets, MapPin, Camera, Save, CheckCircle2, Plus, X, History, CloudSync, CloudOff } from 'lucide-react';
import { WaterRecord } from '../types';

interface Props {
  records: WaterRecord[];
  onAdd: (record: WaterRecord) => void;
  isDarkMode?: boolean;
}

const WaterModule: React.FC<Props> = ({ records, onAdd, isDarkMode }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    source: 'Pozo Profundo',
    method: 'Goteo',
    description: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const openCamera = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: WaterRecord = {
      id: `WAT-${Date.now()}`,
      source: formData.source,
      method: formData.method,
      timestamp: new Date().toISOString(),
      latitude: 19.4326,
      longitude: -99.1332,
      description: formData.description,
      photo: capturedPhoto || undefined,
      // Fix: Align status with the 'Completo' | 'Pendiente de evidencia' type union in types.ts
      status: capturedPhoto ? 'Completo' : 'Pendiente de evidencia',
      syncStatus: 'Pendiente'
    };
    onAdd(newRecord);
    setIsFormOpen(false);
    setCapturedPhoto(null);
  };

  return (
    <div className={`max-w-5xl mx-auto p-6 space-y-8 animate-in fade-in duration-500 pb-32 ${isDarkMode ? 'text-white' : ''}`}>
      <input type="file" accept="image/*" capture="environment" className="hidden" ref={fileInputRef} onChange={handleFileChange} />

      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-[40px] border shadow-sm ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-5">
          <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center border shadow-inner transition-colors ${
            isDarkMode ? 'bg-blue-900/40 text-blue-400 border-blue-800' : 'bg-blue-50 text-blue-600 border-blue-100'
          }`}>
            <Droplets size={32} />
          </div>
          <div>
            <h2 className={`text-2xl font-black uppercase tracking-tight leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Gestión de Agua</h2>
            <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-2 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Monitoreo PSR SINTRAMANGO</p>
          </div>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className={`flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
            isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
          }`}
        >
          <Plus size={18} />
          Registrar Evento
        </button>
      </div>

      <div className="space-y-4">
        <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          <History size={14} /> Bitácora Operativa
        </div>
        {records.length === 0 ? (
          <div className={`border-2 border-dashed rounded-[40px] p-16 text-center ${isDarkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-100'}`}>
            <Droplets size={48} className={`mx-auto mb-4 ${isDarkMode ? 'text-slate-800' : 'text-slate-200'}`} />
            <p className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>No se registran monitoreos de agua en esta unidad.</p>
            <p className={`text-[10px] uppercase text-slate-300 mt-2`}>Comience documentando la calidad o el método de riego actual.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {records.map(rec => (
              <div key={rec.id} className={`p-6 rounded-[32px] border shadow-sm hover:shadow-md transition-all flex flex-col gap-4 overflow-hidden relative ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase w-fit ${
                      isDarkMode ? 'bg-blue-900/30 text-blue-400 border border-blue-900/50' : 'bg-blue-50 text-blue-700'
                    }`}>{rec.source}</span>
                    <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[7px] font-black uppercase w-fit border ${
                      rec.syncStatus === 'Sincronizado' 
                      ? (isDarkMode ? 'bg-green-950/40 text-green-400 border-green-900/40' : 'bg-green-50 text-green-600 border-green-100') 
                      : (isDarkMode ? 'bg-amber-950/40 text-amber-400 border-amber-900/40' : 'bg-amber-50 text-amber-600 border-amber-100')
                    }`}>
                      {rec.syncStatus === 'Sincronizado' ? <CloudSync size={10} /> : <CloudOff size={10} />}
                      {rec.syncStatus}
                    </div>
                  </div>
                  <span className={`text-[9px] font-mono font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{new Date(rec.timestamp).toLocaleDateString()}</span>
                </div>
                {rec.photo && (
                  <div className={`h-32 rounded-2xl overflow-hidden border ${isDarkMode ? 'bg-black border-slate-800' : 'border-slate-100'}`}>
                    <img src={rec.photo} className="w-full h-full object-cover" alt="Evidencia visual" />
                  </div>
                )}
                <div>
                  <h4 className={`text-sm font-black uppercase ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Método: {rec.method}</h4>
                  <p className={`text-xs mt-1 italic leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>"{rec.description || 'Sin observaciones técnicas.'}"</p>
                </div>
                <div className={`flex items-center justify-between pt-4 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                  <div className={`flex items-center gap-2 text-[9px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    <MapPin size={10} className={isDarkMode ? 'text-green-500' : ''} /> {rec.latitude.toFixed(4)}, {rec.longitude.toFixed(4)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[8px] font-black uppercase ${rec.status === 'Completo' ? 'text-green-500' : 'text-amber-500'}`}>
                      {rec.status}
                    </span>
                    <CheckCircle2 size={16} className={rec.status === 'Completo' ? 'text-green-500' : (isDarkMode ? 'text-slate-800' : 'text-slate-200')} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[5000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSubmit} className={`w-full max-w-xl my-auto rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in duration-300 border ${
            isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className={`p-8 border-b flex justify-between items-center ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <div>
                <h3 className="text-xl font-black uppercase tracking-tighter">Bitácora de Monitoreo</h3>
                <p className={`text-[10px] font-bold mt-1 uppercase tracking-widest ${isDarkMode ? 'text-green-500' : 'text-blue-500'}`}>Protocolo Institucional PSR</p>
              </div>
              <button type="button" onClick={() => setIsFormOpen(false)} className={`p-2 rounded-full transition-all ${isDarkMode ? 'bg-slate-900 text-slate-500 hover:text-white' : 'bg-white text-slate-400 hover:bg-slate-100'}`}><X size={24} /></button>
            </div>
            
            <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Fuente de Abastecimiento *</label>
                  <select className={`w-full p-4 border rounded-2xl text-xs font-bold outline-none transition-all ${
                    isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                  }`} value={formData.source} onChange={e => setFormData({...formData, source: e.target.value})}>
                    <option className={isDarkMode ? 'bg-slate-950' : ''}>Pozo Profundo</option>
                    <option className={isDarkMode ? 'bg-slate-950' : ''}>Río / Canal</option>
                    <option className={isDarkMode ? 'bg-slate-950' : ''}>Presa Oficial</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Método de Aplicación *</label>
                  <select className={`w-full p-4 border rounded-2xl text-xs font-bold outline-none transition-all ${
                    isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                  }`} value={formData.method} onChange={e => setFormData({...formData, method: e.target.value})}>
                    <option className={isDarkMode ? 'bg-slate-950' : ''}>Goteo</option>
                    <option className={isDarkMode ? 'bg-slate-950' : ''}>Aspersión</option>
                    <option className={isDarkMode ? 'bg-slate-950' : ''}>Manual</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Respaldo Fotográfico (UP) *</label>
                <div onClick={openCamera} className={`aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-2 overflow-hidden cursor-pointer transition-all hover:bg-opacity-80 group ${
                  isDarkMode ? 'bg-black border-slate-800 hover:border-green-500' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'
                }`}>
                  {capturedPhoto ? (
                    <img src={capturedPhoto} className="w-full h-full object-cover" alt="Registro capturado" />
                  ) : (
                    <>
                      <Camera className={`${isDarkMode ? 'text-slate-800' : 'text-slate-300'}`} size={32} />
                      <span className={`text-[9px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-700' : 'text-slate-400'}`}>Activar Cámara</span>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Detalles y Observaciones *</label>
                <textarea className={`w-full p-4 border rounded-2xl text-sm min-h-[100px] outline-none transition-all ${
                  isDarkMode ? 'bg-black border-slate-800 text-white placeholder:text-slate-800 focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                }`} placeholder="Describa el estado del sistema o hallazgos técnicos..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
              </div>
            </div>

            <div className={`p-8 border-t ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <button type="submit" className={`w-full py-5 rounded-[32px] text-xs font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 ${
                isDarkMode ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-900 text-white shadow-slate-900/20'
              }`}>
                Validar y Guardar Registro
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default WaterModule;