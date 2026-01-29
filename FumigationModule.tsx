import React, { useState, useRef } from 'react';
import { Bug, Save, Camera, MapPin, Clock, AlertCircle, CheckCircle2, FileText, ChevronRight, Plus, X, History, CloudSync, CloudOff } from 'lucide-react';
import { FumigationRecord } from '../types';

interface Props {
  records: FumigationRecord[];
  onAdd: (record: FumigationRecord) => void;
  isDarkMode?: boolean;
}

const FumigationModule: React.FC<Props> = ({ records, onAdd, isDarkMode }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    product: '',
    ingredient: '',
    dose: '',
    rei: '24'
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
    if (!formData.product) {
      alert("Es obligatorio ingresar el nombre del producto fitosanitario.");
      return;
    }

    const newRecord: FumigationRecord = {
      id: `FUM-${Date.now()}`,
      date: new Date().toISOString(),
      product: formData.product,
      activeIngredient: formData.ingredient,
      dose: formData.dose,
      reentryPeriod: formData.rei,
      responsible: 'Inspector Autorizado',
      latitude: 19.432,
      longitude: -99.133,
      photo: capturedPhoto || undefined,
      // Fix: Align status with the 'Completo' | 'Pendiente de evidencia' type union in types.ts
      status: capturedPhoto ? 'Completo' : 'Pendiente de evidencia',
      syncStatus: 'Pendiente'
    };
    onAdd(newRecord);
    setIsFormOpen(false);
    setCapturedPhoto(null);
    setFormData({ product: '', ingredient: '', dose: '', rei: '24' });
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
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-colors ${
            isDarkMode ? 'bg-purple-900/30 text-purple-400 border border-purple-900/50' : 'bg-purple-50 text-purple-600'
          }`}>
            <Bug size={32} />
          </div>
          <div>
            <h2 className={`text-2xl font-black uppercase tracking-tight leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Fitosanitarios</h2>
            <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-2 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Control de Agroquímicos FSMA / PSR</p>
          </div>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className={`px-10 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all ${
            isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/30'
          }`}
        >
          <Plus size={20} />
          Documentar Aplicación
        </button>
      </div>

      <div className="space-y-4">
        <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] px-4 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          <History size={14} /> Historial de Aplicaciones
        </div>
        {records.length === 0 ? (
          <div className={`border-2 border-dashed rounded-[40px] p-16 text-center space-y-4 ${
            isDarkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-100'
          }`}>
            <Bug size={64} className={`mx-auto ${isDarkMode ? 'text-slate-800' : 'text-slate-200'}`} />
            <p className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>No existen aplicaciones de agroquímicos documentadas actualmente.</p>
            <p className={`text-[9px] uppercase text-slate-300 mt-2`}>Utilice el botón superior para registrar una aplicación autorizada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {records.map(rec => (
              <div key={rec.id} className={`p-8 rounded-[40px] border shadow-sm hover:shadow-xl transition-all border-l-8 overflow-hidden relative ${
                isDarkMode ? 'bg-slate-900 border-slate-800 border-l-green-500' : 'bg-white border-slate-200 border-l-purple-500'
              }`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit ${
                        isDarkMode ? 'bg-green-950/40 text-green-400 border border-green-900/50' : 'bg-purple-50 text-purple-600'
                      }`}>Folio: {rec.id.slice(-4)}</span>
                      <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[7px] font-black uppercase w-fit border ${
                        rec.syncStatus === 'Sincronizado' 
                        ? (isDarkMode ? 'bg-green-950/40 text-green-400 border-green-900/40' : 'bg-green-50 text-green-600 border-green-100') 
                        : (isDarkMode ? 'bg-amber-950/40 text-amber-400 border-amber-900/40' : 'bg-amber-50 text-amber-600 border-amber-100')
                      }`}>
                        {rec.syncStatus === 'Sincronizado' ? <CloudSync size={10} /> : <CloudOff size={10} />}
                        {rec.syncStatus}
                      </div>
                    </div>
                    <h3 className={`text-lg font-black mt-2 uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{rec.product}</h3>
                  </div>
                  <div className="text-right">
                    <p className={`text-[10px] font-mono font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{new Date(rec.date).toLocaleDateString()}</p>
                    <span className="text-[8px] font-black text-red-600 uppercase tracking-widest">Reingreso: {rec.reentryPeriod}H</span>
                  </div>
                </div>
                {rec.photo && (
                  <div className={`h-40 rounded-3xl overflow-hidden mb-4 border ${isDarkMode ? 'bg-black border-slate-800' : 'border-slate-50'}`}>
                    <img src={rec.photo} className="w-full h-full object-cover" alt="Etiqueta del producto" />
                  </div>
                )}
                <div className={`space-y-2 border-t pt-4 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                  <div className="flex justify-between text-[10px] font-bold uppercase">
                    <span className={isDarkMode ? 'text-slate-500' : 'text-slate-400'}>Ingrediente Activo:</span>
                    <span className={isDarkMode ? 'text-white' : 'text-slate-800'}>{rec.activeIngredient}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase">
                    <span className={isDarkMode ? 'text-slate-500' : 'text-slate-400'}>Dosis Aplicada:</span>
                    <span className={isDarkMode ? 'text-white' : 'text-slate-800'}>{rec.dose}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className={`text-[8px] font-black uppercase ${rec.status === 'Completo' ? 'text-green-500' : 'text-amber-500'}`}>
                      {rec.status}
                    </span>
                    <CheckCircle2 size={14} className={rec.status === 'Completo' ? 'text-green-500' : (isDarkMode ? 'text-slate-800' : 'text-amber-300')} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[4000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSubmit} className={`w-full max-w-3xl my-auto md:rounded-[48px] overflow-hidden flex flex-col border shadow-2xl animate-in zoom-in duration-300 ${
            isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className={`p-8 border-b flex justify-between items-center ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  isDarkMode ? 'bg-green-600/20 text-green-500 border-green-600/30' : 'bg-purple-100 text-purple-600 border-purple-100'
                }`}>
                  <Bug size={20} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter">Bitácora de Aplicación</h3>
              </div>
              <button type="button" onClick={() => setIsFormOpen(false)} className={`p-2 rounded-full transition-all ${isDarkMode ? 'bg-slate-900 text-slate-500 hover:text-white' : 'bg-slate-100 text-slate-400 hover:bg-white'}`}><X size={32} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 max-h-[60vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Nombre del Producto *</label>
                  <input 
                    type="text" required
                    className={`w-full p-5 border rounded-3xl text-sm font-bold outline-none transition-all ${
                      isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-purple-500'
                    }`}
                    placeholder="Ej. Abamectina 1.8%"
                    value={formData.product}
                    onChange={e => setFormData({...formData, product: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Ingrediente Activo *</label>
                  <input 
                    type="text" required
                    className={`w-full p-5 border rounded-3xl text-sm font-bold outline-none transition-all ${
                      isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-purple-500'
                    }`}
                    placeholder="Composición técnica oficial"
                    value={formData.ingredient}
                    onChange={e => setFormData({...formData, ingredient: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Dosis por Hectárea *</label>
                  <input 
                    type="text" required
                    className={`w-full p-5 border rounded-3xl text-sm font-bold outline-none transition-all ${
                      isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                    }`}
                    placeholder="Ej. 1.5 Litros"
                    value={formData.dose}
                    onChange={e => setFormData({...formData, dose: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Intervalo de Reingreso (Horas) *</label>
                  <input 
                    type="number" required
                    className={`w-full p-5 border rounded-3xl text-sm font-bold outline-none transition-all ${
                      isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                    }`}
                    value={formData.rei}
                    onChange={e => setFormData({...formData, rei: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Respaldo Visual (Etiqueta) *</label>
                  <div 
                    onClick={openCamera}
                    className={`aspect-video rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center gap-3 overflow-hidden cursor-pointer transition-all hover:bg-opacity-80 group ${
                      isDarkMode ? 'bg-black border-slate-800 hover:border-green-500' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {capturedPhoto ? (
                      <img src={capturedPhoto} className="w-full h-full object-cover" alt="Fotografía del producto" />
                    ) : (
                      <>
                        <Camera size={40} className={isDarkMode ? 'text-slate-800' : 'text-slate-300'} />
                        <span className={`text-[9px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-700' : 'text-slate-400'}`}>Capturar Evidencia</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Ubicación Georeferenciada</label>
                  <div className={`aspect-video rounded-[40px] flex flex-col items-center justify-center gap-2 p-6 text-center border ${
                    isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-100 border-slate-50'
                  }`}>
                    <MapPin className={isDarkMode ? 'text-green-500' : 'text-purple-600'} size={32} />
                    <p className="text-[11px] font-mono font-black leading-none">19.432, -99.133</p>
                    <span className={`text-[8px] font-black uppercase tracking-widest ${isDarkMode ? 'text-green-600' : 'text-green-600'}`}>Precisión Certificada</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-8 border-t transition-all ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <button type="submit" className={`w-full py-6 rounded-[32px] text-xs font-black uppercase tracking-widest shadow-2xl active:scale-95 transition-all ${
                isDarkMode ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-900 text-white shadow-slate-900/20'
              }`}>
                Validar y Firmar Bitácora
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default FumigationModule;