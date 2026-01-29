
import React, { useState, useEffect } from 'react';
import { PointType, RiskLevel } from '../types';
// Fixed: Added 'ChevronRight' to the lucide-react imports to fix line 64 error
import { X, Camera, MapPin, CheckCircle2, AlertTriangle, ShieldCheck, ChevronRight } from 'lucide-react';

interface Props {
  onCancel: () => void;
}

const PointCaptureForm: React.FC<Props> = ({ onCancel }) => {
  const [step, setStep] = useState(1);
  const [pointType, setPointType] = useState<PointType | null>(null);
  const [risk, setRisk] = useState<RiskLevel>(RiskLevel.LOW);
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    // Simular obtención de GPS institucional
    setTimeout(() => {
      setCoords({ lat: 19.4326, lng: -99.1332 });
    }, 1000);
  }, []);

  const types = Object.values(PointType);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col animate-in slide-in-from-bottom duration-300 overflow-y-auto">
      {/* Header */}
      <header className="h-16 border-b border-slate-200 px-6 flex items-center justify-between bg-slate-50 sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            {/* Fixed: PointType is an enum, replaced with MapPin icon component to fix line 31 error */}
            <MapPin size={18} />
          </div>
          <div>
            <h2 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Nueva Captura de Campo</h2>
            <p className="text-[9px] text-blue-600 font-bold uppercase tracking-widest">Protocolo FSMA Gate: 1.0</p>
          </div>
        </div>
        <button onClick={onCancel} className="p-2 text-slate-400">
          <X size={24} />
        </button>
      </header>

      <div className="p-6 flex-1 space-y-8 pb-32">
        {/* Step Indicator */}
        <div className="flex items-center space-x-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full ${step >= s ? 'bg-blue-600' : 'bg-slate-200'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Seleccione Tipo de Punto</h3>
            <div className="grid grid-cols-1 gap-3">
              {types.map(t => (
                <button 
                  key={t}
                  onClick={() => { setPointType(t); setStep(2); }}
                  className={`p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                    pointType === t ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t}</span>
                  <ChevronRight size={16} className="text-slate-300" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 text-center">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Captura de Evidencia Visual</h3>
            <div className="aspect-square w-full max-w-sm mx-auto bg-slate-100 rounded-3xl border-2 border-slate-200 border-dashed flex flex-col items-center justify-center space-y-4 group active:bg-slate-200 transition-colors">
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 group-active:scale-90 transition-transform">
                <Camera size={32} />
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tocar para Abrir Cámara</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-3 text-left">
                <MapPin size={20} className="text-blue-600" />
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Ubicación Actual</p>
                  <p className="text-[11px] font-mono text-slate-700">{coords ? `${coords.lat}, ${coords.lng}` : 'Adquiriendo señal...'}</p>
                </div>
              </div>
              {coords && <CheckCircle2 size={16} className="text-green-500" />}
            </div>

            <button 
              onClick={() => setStep(3)}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
            >
              Continuar a Evaluación
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Evaluación de Riesgo Sanitario</h3>
            <div className="grid grid-cols-1 gap-4">
              {[RiskLevel.LOW, RiskLevel.MEDIUM, RiskLevel.HIGH, RiskLevel.CRITICAL].map(r => (
                <button 
                  key={r}
                  onClick={() => setRisk(r)}
                  className={`p-5 rounded-2xl border-2 flex items-center space-x-4 transition-all ${
                    risk === r ? 'border-slate-900 bg-slate-50' : 'border-slate-100'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    r === RiskLevel.LOW ? 'bg-green-500 border-green-600' :
                    r === RiskLevel.MEDIUM ? 'bg-amber-500 border-amber-600' :
                    'bg-red-600 border-red-700'
                  }`} />
                  <span className="text-xs font-black text-slate-800 uppercase tracking-widest">{r}</span>
                </button>
              ))}
            </div>

            <div className="pt-6">
              <button 
                onClick={onCancel}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl shadow-blue-900/40 active:scale-95 transition-all flex items-center justify-center space-x-3"
              >
                <ShieldCheck size={20} />
                <span>Finalizar y Firmar Registro</span>
              </button>
              <p className="text-center text-[9px] text-slate-400 uppercase font-bold mt-4 tracking-widest">
                Los datos se sincronizarán al detectar conexión
              </p>
            </div>
          </div>
        )}
      </div>

      {step > 1 && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur border-t border-slate-100 md:hidden">
          <button 
            onClick={() => setStep(step - 1)}
            className="w-full py-3 border border-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest"
          >
            Regresar al Paso Anterior
          </button>
        </div>
      )}
    </div>
  );
};

export default PointCaptureForm;
