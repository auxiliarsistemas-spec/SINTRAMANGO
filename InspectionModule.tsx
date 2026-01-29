import React, { useState, useRef } from 'react';
import { ClipboardCheck, Save, Camera, MapPin, CheckCircle2, Plus, X, History, ShieldCheck, AlertTriangle, ChevronRight, CloudSync, CloudOff } from 'lucide-react';
import { InspectionRecord } from '../types';

interface Props {
  records: InspectionRecord[];
  onAdd: (record: InspectionRecord) => void;
  isDarkMode?: boolean;
}

const InspectionModule: React.FC<Props> = ({ records, onAdd, isDarkMode }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    hygiene: false,
    fences: false,
    waste: false,
    records: false,
    notes: ''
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
    const newRec: InspectionRecord = {
      id: `INS-${Date.now()}`,
      date: new Date().toISOString(),
      inspector: 'Inspector de Cumplimiento',
      checklist: {
        hygiene: formData.hygiene,
        fences: formData.fences,
        waste: formData.waste,
        records: formData.records
      },
      notes: formData.notes,
      latitude: 19.4326,
      longitude: -99.1332,
      photo: capturedPhoto || undefined,
      // Fix: Align status with the 'Completo' | 'Pendiente de evidencia' type union in types.ts
      status: capturedPhoto ? 'Completo' : 'Pendiente de evidencia',
      syncStatus: 'Pendiente'
    };
    onAdd(newRec);
    setIsFormOpen(false);
    setCapturedPhoto(null);
    setFormData({ hygiene: false, fences: false, waste: false, records: false, notes: '' });
  };

  return (
    <div className={`max-w-4xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500 pb-32 ${isDarkMode ? 'text-white' : ''}`}>
      <input 
        type="file" 
        accept="image/*" 
        capture="environment" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileChange}
      />

      <div className={`p-8 rounded-[40px] border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-5">
          <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-colors border shadow-inner ${
            isDarkMode ? 'bg-green-950/40 text-green-500 border-green-800' : 'bg-green-50 text-green-600 border-green-100'
          }`}>
            <ClipboardCheck size={32} />
          </div>
          <div>
            <h2 className={`text-2xl font-black uppercase tracking-tight leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Inspecciones</h2>
            <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-2 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Auditoría Técnica de Cumplimiento</p>
          </div>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 flex items-center gap-2 ${
            isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20' : 'bg-green-600 hover:bg-green-700 text-white shadow-green-600/20'
          }`}
        >
          <Plus size={18} />
          Nueva Auditoría
        </button>
      </div>

      <div className="space-y-4">
        <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] px-4 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          <History size={14} /> Historial de Revisiones
        </div>
        {records.length === 0 ? (
          <div className={`border-2 border-dashed rounded-[40px] p-16 text-center space-y-4 ${
            isDarkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-100'
          }`}>
            <ClipboardCheck size={64} className={`mx-auto ${isDarkMode ? 'text-slate-800' : 'text-slate-100'}`} />
            <p className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>Sin inspecciones técnicas registradas en esta unidad.</p>
            <p className={`text-[9px] uppercase text-slate-300 mt-2`}>Genere una nueva inspección para validar el cumplimiento normativo.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {records.map(rec => (
              <div key={rec.id} className={`p-8 rounded-[40px] border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden relative ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-6 flex-1">
                  <div className={`w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 border ${
                    isDarkMode ? 'bg-black border-slate-800 text-slate-700' : 'bg-slate-50 border-slate-100 text-slate-400'
                  }`}>
                    {rec.photo ? (
                      <img src={rec.photo} className="w-full h-full object-cover" alt="Detalle de inspección" />
                    ) : (
                      <History size={24} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`text-[9px] font-mono font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Folio: {rec.id.slice(-6)}</span>
                      <h4 className={`text-sm font-black uppercase ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{new Date(rec.date).toLocaleDateString()}</h4>
                      <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[7px] font-black uppercase border ${
                        rec.syncStatus === 'Sincronizado' 
                        ? (isDarkMode ? 'bg-green-950/40 text-green-400 border-green-900/30' : 'bg-green-50 text-green-700 border-green-100') 
                        : (isDarkMode ? 'bg-amber-950/40 text-amber-400 border-amber-900/30' : 'bg-amber-50 text-amber-600 border-amber-100')
                      }`}>
                        {rec.syncStatus === 'Sincronizado' ? <CloudSync size={10} /> : <CloudOff size={10} />}
                        {rec.syncStatus}
                      </div>
                    </div>
                    <p className={`text-xs mt-1 italic ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>"{rec.notes || 'Sin comentarios adicionales.'}"</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`text-[9px] font-black uppercase ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>Cumplimiento Técnico</p>
                    <p className={`text-sm font-black uppercase ${isDarkMode ? 'text-green-500' : 'text-green-600'}`}>
                      {Object.values(rec.checklist).filter(v => v).length} / 4 Puntos
                    </p>
                  </div>
                  <button title="Ver Detalle" className={`p-3 rounded-xl transition-all active:scale-95 ${isDarkMode ? 'bg-slate-800 text-green-500 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><ChevronRight size={20} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[5000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSubmit} className={`w-full max-w-4xl my-auto md:rounded-[48px] overflow-hidden flex flex-col border shadow-2xl animate-in zoom-in duration-300 ${
            isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className={`p-8 border-b flex justify-between items-center ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${isDarkMode ? 'bg-green-600/20 text-green-500 border-green-600/30' : 'bg-green-100 text-green-600 border-green-100'}`}>
                  <ClipboardCheck size={20} />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Protocolo de Inspección</h3>
              </div>
              <button type="button" onClick={() => setIsFormOpen(false)} className={`p-2 rounded-full transition-all ${isDarkMode ? 'bg-slate-900 text-slate-500 hover:text-white' : 'bg-slate-100 text-slate-400 hover:bg-white'}`}><X size={32} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8 max-h-[60vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h4 className={`text-[11px] font-black uppercase tracking-widest border-b pb-2 flex items-center gap-2 ${isDarkMode ? 'text-slate-500 border-slate-800' : 'text-slate-400 border-slate-100'}`}>
                    <CheckCircle2 size={16} className={isDarkMode ? 'text-green-500' : ''} /> Checklist de Verificación
                  </h4>
                  <div className="space-y-4">
                    {[
                      { id: 'hygiene', label: 'Higiene de Personal y Herramientas' },
                      { id: 'fences', label: 'Cercos Perimetrales Íntegros' },
                      { id: 'waste', label: 'Manejo de Desechos y Basura' },
                      { id: 'records', label: 'Bitácoras de Campo Actualizadas' }
                    ].map(item => (
                      <label key={item.id} className={`flex items-center justify-between p-5 rounded-3xl cursor-pointer transition-all active:scale-[0.98] border ${
                        isDarkMode ? 'bg-black border-slate-800 hover:bg-slate-900' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                      }`}>
                        <span className={`text-xs font-bold uppercase ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>{item.label}</span>
                        <input 
                          type="checkbox" 
                          className={`w-6 h-6 rounded-lg ${isDarkMode ? 'text-green-600 accent-green-600' : 'text-green-600'}`}
                          checked={(formData as any)[item.id]}
                          onChange={e => setFormData({...formData, [item.id]: e.target.checked})}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className={`text-[11px] font-black uppercase tracking-widest border-b pb-2 flex items-center gap-2 ${isDarkMode ? 'text-slate-500 border-slate-800' : 'text-slate-400 border-slate-100'}`}>
                    <Camera size={16} className={isDarkMode ? 'text-green-500' : ''} /> Respaldo Visual (Auditoría)
                  </h4>
                  <div 
                    onClick={openCamera}
                    className={`aspect-square rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center gap-4 overflow-hidden cursor-pointer transition-all hover:bg-opacity-80 group ${
                      isDarkMode ? 'bg-black border-slate-800 hover:border-green-500' : 'bg-slate-50 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {capturedPhoto ? (
                      <img src={capturedPhoto} className="w-full h-full object-cover" alt="Registro visual de auditoría" />
                    ) : (
                      <>
                        <Camera className={isDarkMode ? 'text-slate-800' : 'text-slate-300'} size={48} />
                        <p className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-700' : 'text-slate-400'}`}>Activar Cámara Técnica</p>
                      </>
                    )}
                  </div>
                  <div className={`p-5 rounded-3xl border flex items-start gap-4 ${isDarkMode ? 'bg-amber-900/10 border-amber-900/30' : 'bg-amber-50 border-amber-100'}`}>
                    <AlertTriangle className="text-amber-600 shrink-0" size={24} />
                    <p className={`text-[10px] font-bold uppercase leading-relaxed ${isDarkMode ? 'text-amber-500/80' : 'text-amber-700'}`}>Aviso: Desviaciones críticas detectadas activarán automáticamente un protocolo de Acción Correctiva (CAPA).</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Dictamen Final y Hallazgos *</label>
                <textarea 
                  className={`w-full p-6 border rounded-[32px] text-sm min-h-[120px] outline-none transition-all ${
                    isDarkMode ? 'bg-black border-slate-800 text-white placeholder:text-slate-800 focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-green-500'
                  }`}
                  placeholder="Redacte aquí el informe técnico de la inspección..."
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>
            </div>

            <div className={`p-8 border-t transition-colors ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <button type="submit" className={`w-full py-6 rounded-[32px] text-xs font-black uppercase tracking-widest shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all ${
                isDarkMode ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-900 text-white shadow-slate-900/20'
              }`}>
                <ShieldCheck size={20} />
                Finalizar y Validar Auditoría
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default InspectionModule;