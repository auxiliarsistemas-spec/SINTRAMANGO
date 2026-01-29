
import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { GeoPoint, PointType, RiskLevel } from '../types';
import { 
  Layers, MapPin, X, Info, Camera, Filter, 
  Plus, Save, Navigation, Map as MapIcon, 
  Target, AlertCircle, Loader2, CheckCircle2,
  CloudSync, CloudOff, ShieldCheck
} from 'lucide-react';

interface Props {
  points: GeoPoint[];
  onAddPoint: (point: GeoPoint) => void;
  isDarkMode?: boolean;
  mapFocus?: {lat: number, lng: number} | null;
}

const OrchardGIS: React.FC<Props> = ({ points, onAddPoint, isDarkMode, mapFocus }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedPoint, setSelectedPoint] = useState<GeoPoint | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedGPS, setCapturedGPS] = useState<{lat: number, lng: number, accuracy: number} | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  
  const [pointForm, setPointForm] = useState({
    type: PointType.INSPECTION,
    risk: RiskLevel.LOW,
    description: '',
    boundaryType: ''
  });

  const boundaryTypes = [
    'Otro huerto', 'Carretera', 'Zona urbana', 
    'Cuerpo de agua', 'Granja', 'Zona silvestre'
  ];

  // Inicialización del Mapa
  useEffect(() => {
    if (!mapContainerRef.current) return;
    
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([19.4326, -99.1332], 16);
      L.tileLayer('https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {
        maxZoom: 20,
        subdomains:['mt0','mt1','mt2','mt3'],
        attribution: '© Google Maps'
      }).addTo(mapRef.current);
    }

    // Limpiar marcadores anteriores
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker) {
        mapRef.current?.removeLayer(layer);
      }
    });

    // Añadir puntos de interés
    points.forEach(pt => {
      const color = pt.risk === RiskLevel.HIGH || pt.risk === RiskLevel.CRITICAL ? '#ef4444' : '#22c55e';
      const circle = L.circleMarker([pt.latitude, pt.longitude], {
        radius: 12,
        fillColor: color,
        color: pt.syncStatus === 'Pendiente' ? '#f59e0b' : (isDarkMode ? '#000000' : '#ffffff'),
        weight: 3,
        fillOpacity: 0.9
      }).addTo(mapRef.current!);

      circle.on('click', () => setSelectedPoint(pt));
    });
  }, [points, isDarkMode]);

  // Manejar el Enfoque Externo (Focus)
  useEffect(() => {
    if (mapRef.current && mapFocus) {
      mapRef.current.flyTo([mapFocus.lat, mapFocus.lng], 18, {
        duration: 1.5,
        easeLinearity: 0.25
      });
      
      // Buscar si hay un punto existente en esa ubicación para seleccionarlo
      const match = points.find(p => 
        p.latitude.toFixed(4) === mapFocus.lat.toFixed(4) && 
        p.longitude.toFixed(4) === mapFocus.lng.toFixed(4)
      );
      if (match) setSelectedPoint(match);
    }
  }, [mapFocus, points]);

  const captureLocation = () => {
    setIsCapturing(true);
    setGpsError(null);
    setCapturedGPS(null);

    if (!navigator.geolocation) {
      setGpsError("GPS NO COMPATIBLE");
      setIsCapturing(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setCapturedGPS({ lat: latitude, lng: longitude, accuracy });
        setIsCapturing(false);
        if (mapRef.current) {
          mapRef.current.setView([latitude, longitude], 18);
        }
      },
      (error) => {
        setGpsError("SEÑAL GPS NO DISPONIBLE");
        setIsCapturing(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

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

  const handleSaveNewPoint = () => {
    if (!capturedGPS) return;
    
    const newPt: GeoPoint = {
      id: `PT-${Math.floor(Math.random() * 10000)}`,
      type: pointForm.type,
      latitude: capturedGPS.lat,
      longitude: capturedGPS.lng,
      accuracy: capturedGPS.accuracy,
      risk: pointForm.risk,
      timestamp: new Date().toISOString(),
      inspector: 'AUDITOR_01',
      description: pointForm.description,
      boundaryType: pointForm.type === PointType.BOUNDARY ? pointForm.boundaryType : undefined,
      evidenceIds: [],
      photo: capturedPhoto || undefined,
      status: capturedPhoto ? 'Completo' : 'Pendiente de evidencia',
      syncStatus: 'Pendiente'
    };
    
    onAddPoint(newPt);
    setCapturedGPS(null);
    setCapturedPhoto(null);
    setPointForm({ type: PointType.INSPECTION, risk: RiskLevel.LOW, description: '', boundaryType: '' });
  };

  return (
    <div className={`h-full flex flex-col relative animate-in fade-in duration-500 ${isDarkMode ? 'bg-black' : 'bg-slate-50'}`}>
      <input type="file" accept="image/*" capture="environment" className="hidden" ref={fileInputRef} onChange={handleFileChange} />

      <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
        <div className={`backdrop-blur p-3 rounded-2xl border shadow-xl flex items-center justify-between ${
          isDarkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-white/95 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${isDarkMode ? 'bg-green-500' : 'bg-blue-500'}`}></div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Geovigilancia SINTRAMANGO</span>
          </div>
          {capturedGPS && (
            <div className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border ${
              capturedGPS.accuracy < 15 
              ? (isDarkMode ? 'bg-green-950/40 text-green-400 border-green-800' : 'bg-green-50 text-green-700 border-green-200') 
              : (isDarkMode ? 'bg-amber-950/40 text-amber-400 border-amber-800' : 'bg-amber-50 text-amber-700 border-amber-200')
            }`}>
              ±{Math.round(capturedGPS.accuracy)}M
            </div>
          )}
        </div>
        
        {!capturedGPS && (
          <button 
            onClick={captureLocation}
            disabled={isCapturing}
            className={`flex items-center justify-center gap-3 px-6 py-4 rounded-2xl shadow-2xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 ${
              isCapturing 
              ? 'bg-slate-400 text-white cursor-wait' 
              : (isDarkMode ? 'bg-green-600 text-white hover:bg-green-700 shadow-green-900/20' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20 shadow-xl')
            }`}
          >
            {isCapturing ? <Loader2 size={18} className="animate-spin" /> : <Target size={18} />}
            {isCapturing ? 'Verificando GPS...' : 'Certificar Hallazgo Actual'}
          </button>
        )}
      </div>

      <div ref={mapContainerRef} className={`flex-1 w-full ${isDarkMode ? 'bg-slate-950' : 'bg-slate-100'}`}></div>

      {capturedGPS && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-[2000] flex items-end md:items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden border animate-in slide-in-from-bottom duration-300 ${
            isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="p-8 space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black uppercase tracking-tighter">Certificar Hallazgo</h3>
                <button onClick={() => setCapturedGPS(null)} className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-900 text-slate-500 hover:text-white' : 'bg-slate-100 text-slate-400'}`}><X size={20} /></button>
              </div>

              <div className={`p-5 rounded-3xl space-y-3 border ${isDarkMode ? 'bg-black border-slate-800' : 'bg-blue-50 border-blue-100'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Navigation className={isDarkMode ? 'text-green-500' : 'text-blue-600'} size={20} />
                    <span className="text-[11px] font-mono font-black">
                      {capturedGPS.lat.toFixed(6)}, {capturedGPS.lng.toFixed(6)}
                    </span>
                  </div>
                  <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded ${isDarkMode ? 'bg-green-600/20 text-green-500 border border-green-900/30' : 'bg-white text-blue-600'}`}>AUDITABLE</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Tipo de Evento *</label>
                  <select className={`w-full p-4 border rounded-2xl text-xs font-bold uppercase outline-none transition-all ${
                    isDarkMode ? 'bg-black border-slate-800 text-white focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                  }`} value={pointForm.type} onChange={e => setPointForm({...pointForm, type: e.target.value as PointType})}>
                    {Object.values(PointType).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Descripción *</label>
                  <textarea className={`w-full p-4 border rounded-2xl text-sm min-h-[80px] outline-none transition-all ${
                    isDarkMode ? 'bg-black border-slate-800 text-white placeholder:text-slate-800 focus:border-green-600' : 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-blue-500'
                  }`} placeholder="Detalles técnicos..." value={pointForm.description} onChange={e => setPointForm({...pointForm, description: e.target.value})}></textarea>
                </div>
              </div>

              <button onClick={handleSaveNewPoint} className={`w-full py-5 rounded-[32px] text-xs font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 ${
                isDarkMode ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-900 text-white shadow-slate-900/20'
              }`}>
                <Save size={18} />
                Guardar Hallazgo
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedPoint && !capturedGPS && (
        <div className={`absolute inset-x-0 bottom-0 md:inset-y-0 md:right-0 md:left-auto md:w-96 shadow-2xl z-[1500] animate-in slide-in-from-bottom md:slide-in-from-right duration-300 border-t md:border-t-0 md:border-l ${
          isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className={`p-8 h-full flex flex-col ${isDarkMode ? 'text-white' : ''}`}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col gap-2">
                <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full w-fit ${
                  selectedPoint.risk === RiskLevel.HIGH || selectedPoint.risk === RiskLevel.CRITICAL 
                  ? (isDarkMode ? 'bg-red-950/40 text-red-500 border border-red-900/30' : 'bg-red-50 text-red-700') 
                  : (isDarkMode ? 'bg-green-950/40 text-green-500 border border-green-900/30' : 'bg-green-50 text-green-700')
                }`}>
                  {selectedPoint.type}
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tighter">{selectedPoint.id}</h3>
              </div>
              <button onClick={() => setSelectedPoint(null)} className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-900 text-slate-500 hover:text-white' : 'bg-slate-100 text-slate-400'}`}>
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto pr-2">
              <div className={`p-5 rounded-3xl border-l-4 ${
                selectedPoint.risk === RiskLevel.HIGH || selectedPoint.risk === RiskLevel.CRITICAL 
                ? (isDarkMode ? 'bg-red-900/10 border-red-700' : 'bg-red-50 border-red-500') 
                : (isDarkMode ? 'bg-green-900/10 border-green-700' : 'bg-green-50 border-green-500')
              }`}>
                <p className={`text-[10px] font-bold uppercase mb-2 flex items-center gap-1 ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                   <ShieldCheck size={12} className={isDarkMode ? 'text-green-500' : ''} /> Certificado SINTRAMANGO
                </p>
                <p className={`text-sm font-medium leading-relaxed italic ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>"{selectedPoint.description}"</p>
              </div>

              <div className={`grid grid-cols-2 gap-4 text-[10px] font-bold uppercase tracking-widest border-y py-4 ${isDarkMode ? 'border-slate-800 text-slate-500' : 'border-slate-50 text-slate-400'}`}>
                <div>
                  <p>AUDITOR</p>
                  <p className={`text-xs ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{selectedPoint.inspector}</p>
                </div>
                <div>
                  <p>FECHA</p>
                  <p className={`text-xs ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{new Date(selectedPoint.timestamp).toLocaleDateString()}</p>
                </div>
              </div>

              {selectedPoint.photo && (
                <div className={`aspect-video rounded-[32px] overflow-hidden border ${isDarkMode ? 'bg-black border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                  <img src={selectedPoint.photo} className="w-full h-full object-cover" alt="Evidencia" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrchardGIS;
