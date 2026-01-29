
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { NAVIGATION_ITEMS } from './constants';
import { 
  Orchard, OrchardStatus, CertType, 
  GeoPoint, WaterRecord, FumigationRecord, 
  InspectionRecord, PointType, RiskLevel, SyncStatus,
  User, UserRole, SystemNotification, AuditLogEntry, UserSession
} from './types';
import Dashboard from './components/Dashboard';
import OrchardGIS from './components/OrchardGIS';
import WaterModule from './components/WaterModule';
import EvidenceRepository from './components/EvidenceRepository';
import FumigationModule from './components/FumigationModule';
import UserManagement from './components/UserManagement';
import InspectionModule from './components/InspectionModule';
import OrchardList from './components/OrchardList';
import OrchardForm from './components/OrchardForm';
import ReportsModule from './components/ReportsModule';
import SanitaryTimeline from './components/SanitaryTimeline';

import { 
  ShieldAlert, Users, Eye, Plus, Menu, X, 
  Droplets, Bug, AlertTriangle, MapPin, 
  Camera, Home, ClipboardCheck, LayoutGrid,
  Wifi, WifiOff, RefreshCw, CloudSync,
  Sun, Moon, ChevronLeft, ChevronRight,
  FileBarChart, LogOut, Bell, History,
  Lock, Key, ShieldCheck, Timer, Activity,
  Monitor
} from 'lucide-react';

// Configuraciones de Seguridad Institucional
const IDLE_TIMEOUT = 30 * 60 * 1000; // 30 minutos
const MAX_SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 horas
const WARNING_BEFORE = 2 * 60 * 1000; // 2 minutos antes del cierre

// Mapeo de Credenciales Institucionales
const SYSTEM_CREDENTIALS: Record<string, string> = {
  'Gustavo': 'Sistemas',
  'Liz': 'Inocuidad',
  'Carlos': 'Llamas',
  'Capturista': '12345'
};

const App: React.FC = () => {
  // Authentication & Session State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sitra_session');
    return saved ? JSON.parse(saved) : null;
  });
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(() => {
    return localStorage.getItem('sitra_active_session_id');
  });
  
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [sessionWarning, setSessionWarning] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // App State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isAuditMode, setAuditMode] = useState(false);
  const [showOrchardForm, setShowOrchardForm] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // GIS Focus State
  const [mapFocus, setMapFocus] = useState<{lat: number, lng: number} | null>(null);

  // Persistence State
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('sitra_users');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'USR-ADMIN',
        username: 'Gustavo',
        name: 'Gustavo Administrador',
        role: UserRole.SUPERADMIN,
        email: 'auxiliarsistemas@mangoemex.com',
        status: 'Activo'
      },
      {
        id: 'USR-LIZ',
        username: 'Liz',
        name: 'Liz Administradora',
        role: UserRole.SUPERADMIN,
        email: 'liz@mangoemex.com',
        status: 'Activo'
      },
      {
        id: 'USR-CARLOS',
        username: 'Carlos',
        name: 'Carlos Administrador',
        role: UserRole.SUPERADMIN,
        email: 'carlos@mangoemex.com',
        status: 'Activo'
      },
      {
        id: 'USR-CAPT',
        username: 'Capturista',
        name: 'Operador Capturista',
        role: UserRole.OPERATOR,
        email: 'captura@mangoemex.com',
        status: 'Activo'
      }
    ];
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem('sitra_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem('sitra_audit_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [sessionHistory, setSessionHistory] = useState<UserSession[]>(() => {
    const saved = localStorage.getItem('sitra_session_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [orchards, setOrchards] = useState<Orchard[]>(() => {
    const saved = localStorage.getItem('sitra_orchards');
    return saved ? JSON.parse(saved) : [{
      id: 'HU-001-2024',
      name: 'San José del Monte',
      location: 'Michoacán, México',
      species: 'Mango',
      variety: 'Ataulfo',
      owner: 'Juan Pérez García',
      registrationNumber: 'REG-MICH-001',
      surfaceHa: 12.5,
      phenologicalStage: 'Vegetativo',
      latitude: 19.4326,
      longitude: -99.1332,
      certification: CertType.ORGANIC,
      status: OrchardStatus.ACTIVE,
    }];
  });

  const [activeOrchardId, setActiveOrchardId] = useState<string>(() => {
    return localStorage.getItem('sitra_active_orchard_id') || orchards[0]?.id || '';
  });

  const [geoPoints, setGeoPoints] = useState<GeoPoint[]>(() => JSON.parse(localStorage.getItem('sitra_points') || '[]'));
  const [waterRecords, setWaterRecords] = useState<WaterRecord[]>(() => JSON.parse(localStorage.getItem('sitra_water') || '[]'));
  const [fumigationRecords, setFumigationRecords] = useState<FumigationRecord[]>(() => JSON.parse(localStorage.getItem('sitra_fumigation') || '[]'));
  const [inspectionRecords, setInspectionRecords] = useState<InspectionRecord[]>(() => JSON.parse(localStorage.getItem('sitra_inspections') || '[]'));

  const activeOrchard = orchards.find(o => o.id === activeOrchardId);

  // Persistence Sync
  useEffect(() => { localStorage.setItem('sitra_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('sitra_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('sitra_audit_logs', JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem('sitra_session_history', JSON.stringify(sessionHistory)); }, [sessionHistory]);
  useEffect(() => { localStorage.setItem('sitra_orchards', JSON.stringify(orchards)); }, [orchards]);
  useEffect(() => { localStorage.setItem('sitra_points', JSON.stringify(geoPoints)); }, [geoPoints]);
  useEffect(() => { localStorage.setItem('sitra_water', JSON.stringify(waterRecords)); }, [waterRecords]);
  useEffect(() => { localStorage.setItem('sitra_fumigation', JSON.stringify(fumigationRecords)); }, [fumigationRecords]);
  useEffect(() => { localStorage.setItem('sitra_inspections', JSON.stringify(inspectionRecords)); }, [inspectionRecords]);
  useEffect(() => { localStorage.setItem('sitra_active_orchard_id', activeOrchardId); }, [activeOrchardId]);

  // Auditoría Centralizada
  const addAuditLog = useCallback((action: string, module: string, details: string, result: 'Éxito' | 'Error' | 'Advertencia' = 'Éxito') => {
    if (!currentUser) return;
    const newLog: AuditLogEntry = {
      id: `LOG-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      userId: currentUser.id,
      username: currentUser.username,
      role: currentUser.role,
      action,
      module,
      timestamp: new Date().toISOString(),
      details,
      result
    };
    setAuditLogs(prev => [newLog, ...prev].slice(0, 2000));
  }, [currentUser]);

  // handleCredentialRequest fix
  const handleCredentialRequest = useCallback((name: string, reason: string) => {
    const newNotification: SystemNotification = {
      id: `NOT-${Date.now()}`,
      type: 'CREDENTIAL_REQUEST',
      from: name,
      message: `Solicitud de nueva credencial: ${reason}`,
      timestamp: new Date().toISOString(),
      read: false,
      details: { name, reason }
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  // Función de Navegación GIS Centralizada
  const handleNavigateToGIS = useCallback((lat: number, lng: number) => {
    setMapFocus({ lat, lng });
    setActiveTab('gis');
    addAuditLog('Navegación Georeferenciada', 'GIS', `Visualización de ubicación en coordenadas: ${lat}, ${lng}`, 'Éxito');
  }, [addAuditLog]);

  // Gestión de Sesiones y Concurrencia
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const validPassword = SYSTEM_CREDENTIALS[loginForm.username];
    
    if (validPassword && loginForm.password === validPassword) {
      const authenticatedUser = users.find(u => u.username === loginForm.username) || users[0];
      const sessionId = `SES-${Date.now()}`;
      
      const newSession: UserSession = {
        id: sessionId,
        userId: authenticatedUser.id,
        username: authenticatedUser.username,
        startTime: new Date().toISOString(),
        deviceInfo: navigator.userAgent,
        type: authenticatedUser.role
      };

      setCurrentUser(authenticatedUser);
      setCurrentSessionId(sessionId);
      setSessionHistory(prev => [newSession, ...prev]);
      
      localStorage.setItem('sitra_session', JSON.stringify(authenticatedUser));
      localStorage.setItem('sitra_active_session_id', sessionId);
      localStorage.setItem(`sitra_token_${authenticatedUser.id}`, sessionId); 
      
      addAuditLog('Acceso al Sistema', 'Seguridad', `Inicio de sesión autorizado para ${authenticatedUser.username}`, 'Éxito');
      setLastActivity(Date.now());
    } else {
      addAuditLog('Intento de Acceso Fallido', 'Seguridad', `Credenciales incorrectas para usuario: ${loginForm.username}`, 'Error');
      setLoginError('Las credenciales proporcionadas no son válidas o la cuenta está restringida.');
    }
  };

  const handleLogout = useCallback((reason: string = 'Cierre de sesión manual') => {
    if (!currentUser || !currentSessionId) return;

    setSessionHistory(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        const endTime = new Date();
        const startTime = new Date(s.startTime);
        return {
          ...s,
          endTime: endTime.toISOString(),
          duration: Math.floor((endTime.getTime() - startTime.getTime()) / 1000)
        };
      }
      return s;
    }));

    addAuditLog('Finalización de Sesión', 'Seguridad', `Motivo: ${reason}`, 'Éxito');
    
    setCurrentUser(null);
    setCurrentSessionId(null);
    setSessionWarning(false);
    localStorage.removeItem('sitra_session');
    localStorage.removeItem('sitra_active_session_id');
    setActiveTab('dashboard');
  }, [currentUser, currentSessionId, addAuditLog]);

  // Monitor de Inactividad y Caducidad
  useEffect(() => {
    if (!currentUser) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsedSinceActivity = now - lastActivity;
      
      const activeToken = localStorage.getItem(`sitra_token_${currentUser.id}`);
      if (activeToken && activeToken !== currentSessionId) {
        alert("Aviso de Seguridad: Su sesión ha sido iniciada en otro dispositivo. Por protocolo institucional, esta sesión se cerrará automáticamente.");
        handleLogout('Cierre por concurrencia de dispositivos');
        return;
      }

      if (elapsedSinceActivity > (IDLE_TIMEOUT - WARNING_BEFORE) && !sessionWarning) {
        setSessionWarning(true);
      }

      if (elapsedSinceActivity > IDLE_TIMEOUT) {
        handleLogout('Caducidad de sesión por inactividad prolongada (30m)');
      }

      const sessionStartTime = new Date(sessionHistory.find(s => s.id === currentSessionId)?.startTime || 0).getTime();
      if (now - sessionStartTime > MAX_SESSION_DURATION) {
        handleLogout('Finalización de jornada operativa (Límite 8h)');
      }
    }, 10000);

    const updateActivity = () => {
      setLastActivity(Date.now());
      if (sessionWarning) setSessionWarning(false);
    };

    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keydown', updateActivity);

    return () => {
      clearInterval(interval);
      window.removeEventListener('mousemove', updateActivity);
      window.removeEventListener('keydown', updateActivity);
    };
  }, [currentUser, lastActivity, sessionWarning, handleLogout, currentSessionId, sessionHistory]);

  // Network & Sync
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncPendingData = useCallback(async () => {
    if (!isOnline || isSyncing) return;
    setIsSyncing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setGeoPoints(prev => prev.map(p => ({ ...p, syncStatus: 'Sincronizado' as SyncStatus })));
      setWaterRecords(prev => prev.map(w => ({ ...w, syncStatus: 'Sincronizado' as SyncStatus })));
      setFumigationRecords(prev => prev.map(f => ({ ...f, syncStatus: 'Sincronizado' as SyncStatus })));
      setInspectionRecords(prev => prev.map(i => ({ ...i, syncStatus: 'Sincronizado' as SyncStatus })));
      addAuditLog('Sincronización de Datos', 'Infraestructura', 'Los registros pendientes han sido respaldados en el servidor central.', 'Éxito');
    } catch (e) {
      addAuditLog('Fallo de Sincronización', 'Infraestructura', 'No se pudo establecer conexión con el servidor de respaldo.', 'Error');
    } finally { setIsSyncing(false); }
  }, [isOnline, isSyncing, addAuditLog]);

  const filteredNavItems = NAVIGATION_ITEMS.filter(item => {
    if (['users', 'audit', 'notifications'].includes(item.id)) {
      return currentUser?.role === UserRole.SUPERADMIN;
    }
    return true;
  });

  if (!currentUser) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in duration-500">
          <div className="bg-slate-950 p-10 text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-[28px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-900/40">
              <ShieldAlert size={40} className="text-white" />
            </div>
            <h1 className="text-white text-2xl font-black uppercase tracking-tighter">SINTRAMANGO</h1>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Plataforma de Control Institucional</p>
          </div>
          <form onSubmit={handleLogin} className="p-10 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Identificador de Usuario</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input type="text" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-slate-900" placeholder="Ej: Funcionario_01" value={loginForm.username} onChange={e => setLoginForm({...loginForm, username: e.target.value})} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contraseña de Acceso</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input type="password" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-slate-900" placeholder="••••••••" value={loginForm.password} onChange={e => setLoginForm({...loginForm, password: e.target.value})} />
              </div>
            </div>
            {loginError && <p className="text-red-600 text-[11px] font-bold uppercase text-center leading-tight">{loginError}</p>}
            <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3">
              <Key size={18} /> Iniciar Operación
            </button>
          </form>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (showOrchardForm) return <OrchardForm onSave={(o) => { setOrchards([...orchards, o]); setShowOrchardForm(false); addAuditLog('Registro de Unidad de Producción', 'Gestión', `Alta de nueva unidad: ${o.name}`); }} onCancel={() => setShowOrchardForm(false)} isDarkMode={isDarkMode} />;

    switch (activeTab) {
      case 'dashboard': return <Dashboard orchards={orchards} onQuickCapture={(tab) => setActiveTab(tab)} isDarkMode={isDarkMode} isAdmin={currentUser.role === UserRole.SUPERADMIN} onCredentialRequest={(n, r) => { handleCredentialRequest(n, r); addAuditLog('Solicitud de Credencial', 'Seguridad', `El usuario ${n} ha solicitado acceso formal.`); }} />;
      case 'orchards': return <OrchardList orchards={orchards} onAdd={() => setShowOrchardForm(true)} onSelect={setActiveOrchardId} activeId={activeOrchardId} isDarkMode={isDarkMode} />;
      case 'sanitary': return <SanitaryTimeline onNavigateToGIS={handleNavigateToGIS} isDarkMode={isDarkMode} />;
      case 'gis': return <OrchardGIS points={geoPoints} onAddPoint={(p) => { setGeoPoints([...geoPoints, p]); addAuditLog('Punto GIS Georeferenciado', 'Trazabilidad', `Registro de ubicación tipo ${p.type}`); }} isDarkMode={isDarkMode} mapFocus={mapFocus} />;
      case 'irrigation': return <WaterModule records={waterRecords} onAdd={(r) => { setWaterRecords([r, ...waterRecords]); addAuditLog('Monitoreo de Calidad de Agua', 'Inocuidad', `Fuente: ${r.source}`); }} isDarkMode={isDarkMode} />;
      case 'fumigation': return <FumigationModule records={fumigationRecords} onAdd={(r) => { setFumigationRecords([r, ...fumigationRecords]); addAuditLog('Aplicación de Fitosanitarios', 'Manejo', `Producto: ${r.product}`); }} isDarkMode={isDarkMode} />;
      case 'inspections': return <InspectionModule records={inspectionRecords} onAdd={(r) => { setInspectionRecords([r, ...inspectionRecords]); addAuditLog('Inspección de Cumplimiento', 'Auditoría', `Evaluación completada con ${Object.values(r.checklist).filter(v => v).length} puntos aprobados.`); }} isDarkMode={isDarkMode} />;
      case 'reports': return <ReportsModule orchards={orchards} geoPoints={geoPoints} waterRecords={waterRecords} fumigationRecords={fumigationRecords} inspectionRecords={inspectionRecords} isOnline={isOnline} isDarkMode={isDarkMode} />;
      case 'users': return <UserManagement users={users} onUpdateUsers={(u) => { setUsers(u); addAuditLog('Actualización de Usuarios', 'Administración', 'Modificación masiva en el directorio de acceso.'); }} isDarkMode={isDarkMode} />;
      case 'audit': return (
        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          <div className="flex items-center justify-between border-b pb-8 border-slate-200">
            <div className="flex items-center gap-4">
              <History size={32} className="text-blue-600" />
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Consola de Auditoría</h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Historial Inalterable de Actividad Institucional</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setActiveTab('audit')} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase">Eventos</button>
              <button onClick={() => setActiveTab('sessions')} className="px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase">Accesos</button>
            </div>
          </div>
          <div className="space-y-3">
            {auditLogs.length === 0 ? (
              <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[40px]">
                <ShieldCheck size={48} className="mx-auto text-slate-200 mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">No se registran eventos de auditoría en este periodo.</p>
              </div>
            ) : (
              auditLogs.map(log => (
                <div key={log.id} className={`p-5 rounded-[28px] border flex items-center justify-between transition-all hover:scale-[1.01] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      log.result === 'Éxito' ? 'bg-green-50 text-green-600' : 
                      log.result === 'Error' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {log.result === 'Éxito' ? <ShieldCheck size={22} /> : <AlertTriangle size={22} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-black uppercase tracking-tighter">{log.action}</p>
                        <span className={`text-[8px] px-2 py-0.5 rounded-full font-black ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>{log.module}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Funcionario: {log.username} | Rol: {log.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono text-slate-400">{new Date(log.timestamp).toLocaleString()}</p>
                    <p className={`text-[9px] mt-1 font-bold italic truncate max-w-[300px] ${log.result === 'Error' ? 'text-red-500' : 'text-slate-500'}`}>{log.details}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      );
      case 'sessions': return (
        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          <div className="flex items-center justify-between border-b pb-8 border-slate-200">
            <div className="flex items-center gap-4">
              <Activity size={32} className="text-purple-600" />
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Control de Sesiones</h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Monitoreo de Permanencia y Accesos al Sistema</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setActiveTab('audit')} className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase">Eventos</button>
              <button onClick={() => setActiveTab('sessions')} className="px-6 py-3 bg-purple-600 text-white rounded-xl text-[10px] font-black uppercase">Accesos</button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {sessionHistory.length === 0 ? (
               <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[40px]">
                 <Monitor size={48} className="mx-auto text-slate-200 mb-4" />
                 <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Sin historial de sesiones para este funcionario.</p>
               </div>
            ) : (
              sessionHistory.map(session => (
                <div key={session.id} className={`p-6 rounded-[32px] border flex items-center justify-between ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${session.endTime ? 'bg-slate-50 text-slate-400' : 'bg-green-50 text-green-600 animate-pulse'}`}>
                      <Monitor size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-black uppercase tracking-tighter">{session.username}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{session.type} | ID Sesión: {session.id}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-8 text-right">
                    <div><p className="text-[8px] font-black uppercase text-slate-400">Inicio</p><p className="text-[10px] font-mono">{new Date(session.startTime).toLocaleTimeString()}</p></div>
                    <div><p className="text-[8px] font-black uppercase text-slate-400">Término</p><p className="text-[10px] font-mono">{session.endTime ? new Date(session.endTime).toLocaleTimeString() : 'En curso'}</p></div>
                    <div><p className="text-[8px] font-black uppercase text-slate-400">Tiempo</p><p className="text-[10px] font-mono font-bold text-blue-600">{session.duration ? `${Math.floor(session.duration / 60)}m ${session.duration % 60}s` : '--'}</p></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      );
      default: return <Dashboard orchards={orchards} onQuickCapture={(tab) => setActiveTab(tab)} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden flex-col md:flex-row transition-colors duration-300 ${isDarkMode ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {sessionWarning && (
        <div className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-white rounded-[40px] p-10 text-center shadow-2xl border-4 border-amber-500 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Timer size={40} className="animate-pulse" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900">Aviso de Expiración</h2>
            <p className="text-sm text-slate-500 mt-4 leading-relaxed font-medium">Por protocolos de seguridad institucional, su sesión expira tras 30 minutos de inactividad.</p>
            <button onClick={() => setLastActivity(Date.now())} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs mt-8 shadow-xl">Continuar Actividad</button>
          </div>
        </div>
      )}

      {isSidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-50 bg-slate-900 text-white flex flex-col shadow-2xl transition-all duration-300 transform ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'} md:relative md:translate-x-0 ${isSidebarCollapsed ? 'md:w-20' : 'md:w-64'} ${isDarkMode ? 'bg-slate-950 border-r border-slate-800' : 'bg-slate-900'}`}>
        <div className={`p-4 border-b border-slate-800 flex items-center h-16 shrink-0 ${isSidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
          <div className={`flex items-center gap-3 ${isSidebarCollapsed ? 'hidden' : 'flex'}`}>
            <div className={`w-8 h-8 ${isDarkMode ? 'bg-green-600' : 'bg-blue-600'} rounded-lg flex items-center justify-center`}><ShieldAlert size={18} /></div>
            <span className="font-black text-sm tracking-tighter uppercase leading-none">SINTRAMANGO</span>
          </div>
          <button onClick={() => setSidebarCollapsed(!isSidebarCollapsed)} className="hidden md:flex p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{isSidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}</button>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden p-1.5 text-slate-500 hover:text-white"><X size={24} /></button>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto scrollbar-hide">
          {filteredNavItems.map((item) => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} className={`w-full flex items-center py-4 transition-all group relative ${isSidebarCollapsed ? 'justify-center px-0' : 'px-6'} ${activeTab === item.id || (activeTab === 'sessions' && item.id === 'audit') ? (isDarkMode ? 'bg-green-600/20 text-green-400 border-r-4 border-green-500' : 'bg-blue-600/20 text-white border-r-4 border-blue-500') : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <div className={`${activeTab === item.id ? (isDarkMode ? 'text-green-400' : 'text-blue-400') : 'text-slate-500 group-hover:text-white'}`}>{item.icon}</div>
              <span className={`ml-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-opacity duration-200 ${isSidebarCollapsed ? 'md:opacity-0 md:w-0 overflow-hidden' : 'opacity-100'}`}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className={`p-4 border-t border-slate-800 flex flex-col gap-2 ${isSidebarCollapsed ? 'items-center' : ''}`}>
           <button onClick={() => handleLogout()} className={`flex items-center gap-3 py-3 text-red-500 hover:text-red-400 transition-colors ${isSidebarCollapsed ? 'justify-center' : 'px-2'}`}><LogOut size={18} /> {!isSidebarCollapsed && <span className="text-[9px] font-black uppercase">Finalizar Operación</span>}</button>
           {!isSidebarCollapsed && (
            <div className="p-3 bg-slate-800/50 rounded-2xl flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-black">{currentUser.username[0]}</div>
               <div className="truncate">
                  <p className="text-[9px] text-white font-black uppercase truncate">{currentUser.name}</p>
                  <p className="text-[7px] text-blue-400 font-black uppercase tracking-widest">{currentUser.role}</p>
               </div>
            </div>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className={`h-16 border-b flex items-center justify-between px-6 z-20 shadow-sm shrink-0 transition-colors duration-300 ${isDarkMode ? 'bg-black border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className={`md:hidden p-2 -ml-2 ${isDarkMode ? 'text-white' : 'text-slate-600'}`}><Menu size={20} /></button>
            <div className="flex flex-col">
              <h1 className={`text-[10px] font-black uppercase tracking-widest leading-none mb-1 ${isDarkMode ? 'text-green-500' : 'text-slate-400'}`}>{NAVIGATION_ITEMS.find(i => i.id === activeTab)?.label || 'Sistema Operativo'}</h1>
              <span className={`text-xs font-black uppercase truncate max-w-[120px] sm:max-w-[200px] md:max-w-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{activeOrchard?.name || 'SELECCIONAR UNIDAD'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={`flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-lg border transition-all active:scale-95 ${isDarkMode ? 'bg-slate-900 border-slate-700 text-green-400' : 'bg-slate-100 border-slate-200 text-slate-600'}`}><Sun size={14} /></button>
            <div className={`flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-full border transition-all ${isOnline ? 'bg-green-50 border-green-100 text-green-700' : 'bg-amber-50 border-amber-100 text-amber-700'}`}><Wifi size={14} /></div>
            {isOnline && <button onClick={syncPendingData} disabled={isSyncing} title="Sincronizar ahora" className={`p-2 rounded-lg border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-500'} ${isSyncing ? 'animate-spin' : ''}`}><RefreshCw size={16} /></button>}
          </div>
        </header>
        <div className={`flex-1 overflow-y-auto pb-24 md:pb-8 transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-slate-50'}`}>{renderContent()}</div>

        {/* Bottom Navigation for Mobile */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 flex items-center overflow-x-auto px-4 h-16 z-[100] scrollbar-hide">
          {filteredNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center min-w-[72px] h-full transition-all ${
                activeTab === item.id ? 'text-blue-400' : 'text-slate-400'
              }`}
            >
              <div className={`${activeTab === item.id ? 'scale-110' : 'scale-100'} transition-transform`}>
                {item.icon}
              </div>
              <span className="text-[8px] font-black uppercase tracking-tighter mt-1 whitespace-nowrap overflow-hidden text-ellipsis px-1">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default App;
