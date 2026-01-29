
import React, { useState } from 'react';
import { Orchard, OrchardStatus, CertType } from '../types';
import { Save, X, Navigation, AlertTriangle, ClipboardList, Info } from 'lucide-react';

interface Props {
  onSave: (orchard: Orchard) => void;
  onCancel: () => void;
  isDarkMode?: boolean;
}

const PHENOLOGICAL_STAGES = [
  'Vegetativo',
  'Floración',
  'Amarre de fruto',
  'Crecimiento de fruto',
  'Maduración',
  'Cosecha',
  'Pos-cosecha / Dormancia'
];

const OrchardForm: React.FC<Props> = ({ onSave, onCancel, isDarkMode }) => {
  const [formData, setFormData] = useState<Partial<Orchard>>({
    id: `HU-${Math.floor(Math.random() * 900) + 100}-${new Date().getFullYear()}`,
    status: OrchardStatus.ACTIVE,
    certification: CertType.CONVENTIONAL,
    species: 'Mango',
    phenologicalStage: 'Vegetativo',
    latitude: 19.4326,
    longitude: -99.1332
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name?.trim()) newErrors.name = "El nombre de la unidad es obligatorio.";
    if (!formData.owner?.trim()) newErrors.owner = "El nombre del responsable es obligatorio.";
    if (!formData.registrationNumber?.trim()) newErrors.registrationNumber = "El número de inscripción oficial es obligatorio.";
    if (!formData.surfaceHa || formData.surfaceHa <= 0) newErrors.surfaceHa = "La superficie debe ser un valor positivo.";
    if (!formData.location?.trim()) newErrors.location = "La ubicación geográfica es obligatoria.";
    if (!formData.variety?.trim()) newErrors.variety = "Especifique las variedades cultivadas.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData as Orchard);
    }
  };

  const inputClasses = (fieldName: string) => `w-full px-4 py-2 border rounded-lg text-sm outline-none transition-all ${
    isDarkMode 
    ? `bg-black border-slate-800 text-white ${errors[fieldName] ? 'border-red-600 focus:ring-2 focus:ring-red-900/20' : 'focus:ring-2 focus:ring-green-900/20 focus:border-green-600'}`
    : `bg-white border-slate-200 text-slate-900 ${errors[fieldName] ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'focus:ring-2 focus:ring-blue-500'}`
  }`;

  return (
    <div className={`max-w-4xl mx-auto animate-in fade-in zoom-in duration-300 p-4 md:p-0 ${isDarkMode ? 'text-white' : ''}`}>
      <div className={`border rounded-xl shadow-lg overflow-hidden ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className={`px-8 py-6 flex items-center justify-between ${isDarkMode ? 'bg-black border-b border-slate-800' : 'bg-slate-900'}`}>
          <div className="text-white">
            <h2 className="text-lg font-bold uppercase tracking-tight">Registro de Unidad de Producción</h2>
            <p className={`text-xs mt-1 uppercase tracking-widest ${isDarkMode ? 'text-green-500' : 'text-slate-400'}`}>Gestión Técnica SINTRAMANGO</p>
          </div>
          <button onClick={onCancel} className={`${isDarkMode ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-white'} transition-colors`}>
            <X size={24} />
          </button>
        </div>

        {Object.keys(errors).length > 0 && (
          <div className={`m-8 p-4 border rounded-lg flex items-start gap-3 ${isDarkMode ? 'bg-red-900/20 border-red-900/40' : 'bg-red-50 border-red-100'}`}>
            <AlertTriangle className="text-red-600 mt-0.5" size={18} />
            <div className="space-y-1">
              <p className={`text-[10px] font-black uppercase ${isDarkMode ? 'text-red-400' : 'text-red-700'}`}>Errores en el registro:</p>
              <ul className={`list-disc list-inside text-[10px] font-bold uppercase ${isDarkMode ? 'text-red-400/80' : 'text-red-600'}`}>
                {Object.values(errors).map((err, i) => <li key={i}>{err}</li>)}
              </ul>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className={`text-xs font-bold uppercase tracking-widest flex items-center ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>1</span>
                Datos de Identificación
              </h3>
              
              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Nombre de la UP *</label>
                <input type="text" placeholder="Ej: Unidad Los Olivos" className={inputClasses('name')} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>

              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Responsable / Propietario *</label>
                <input type="text" placeholder="Nombre completo" className={inputClasses('owner')} onChange={e => setFormData({...formData, owner: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>N° Inscripción Oficial *</label>
                  <input type="text" placeholder="Folio REG-XXX-000" className={inputClasses('registrationNumber')} onChange={e => setFormData({...formData, registrationNumber: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Superficie Total (Ha) *</label>
                  <input type="number" step="0.01" placeholder="0.00" className={inputClasses('surfaceHa')} onChange={e => setFormData({...formData, surfaceHa: parseFloat(e.target.value)})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Ubicación Política *</label>
                <input type="text" placeholder="Municipio, Estado" className={inputClasses('location')} onChange={e => setFormData({...formData, location: e.target.value})} />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className={`text-xs font-bold uppercase tracking-widest flex items-center ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>2</span>
                Especificaciones Técnicas
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Especie Principal</label>
                  <input type="text" value={formData.species} readOnly className={`w-full px-4 py-2 border rounded-lg text-sm ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`} />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Variedades Cultivadas *</label>
                  <input type="text" placeholder="Ej. Ataulfo, Kent" className={inputClasses('variety')} onChange={e => setFormData({...formData, variety: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Estatus Fenológico Actual *</label>
                <select className={`w-full px-4 py-2 border rounded-lg text-sm outline-none cursor-pointer ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`} value={formData.phenologicalStage} onChange={e => setFormData({...formData, phenologicalStage: e.target.value})}>
                  {PHENOLOGICAL_STAGES.map(stage => <option key={stage} value={stage} className={isDarkMode ? 'bg-slate-950' : ''}>{stage}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Régimen de Certificación</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(CertType).map(cert => (
                    <button
                      key={cert}
                      type="button"
                      onClick={() => setFormData({...formData, certification: cert})}
                      className={`px-2 py-2 text-[10px] font-bold uppercase rounded-lg border transition-all ${
                        formData.certification === cert 
                        ? (isDarkMode ? 'bg-green-600 text-white border-green-500' : 'bg-blue-600 text-white border-blue-600')
                        : (isDarkMode ? 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300')
                      }`}
                    >
                      {cert}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`p-4 border rounded-lg flex items-start space-x-3 ${isDarkMode ? 'bg-amber-900/10 border-amber-900/30' : 'bg-amber-50 border-amber-100'}`}>
                <AlertTriangle size={18} className="text-amber-600 mt-0.5 flex-shrink-0" />
                <p className={`text-[9px] font-bold leading-relaxed uppercase ${isDarkMode ? 'text-amber-500/80' : 'text-amber-800'}`}>
                  Aviso: La información vertida en este registro es auditable bajo los lineamientos SINTRAMANGO (FSMA/PSR).
                </p>
              </div>
            </div>
          </div>

          <div className={`pt-8 border-t flex items-center justify-end space-x-4 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
            <button type="button" onClick={onCancel} className={`px-6 py-2 text-xs font-bold uppercase transition-colors ${isDarkMode ? 'text-slate-500 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}>
              Descartar
            </button>
            <button type="submit" className={`px-8 py-2.5 rounded-lg text-xs font-bold uppercase shadow-md active:scale-95 transition-all flex items-center gap-2 ${
              isDarkMode ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}>
              <Save size={16} />
              Guardar en Directorio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrchardForm;
