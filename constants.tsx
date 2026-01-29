
import React from 'react';
import { 
  Home, 
  MapPin, 
  Droplets, 
  Bug, 
  Users, 
  Camera,
  ClipboardCheck,
  ShieldAlert,
  LayoutGrid,
  FileBarChart,
  History,
  Bell,
  Activity
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Estatus Operativo', icon: <Home size={18} /> },
  { id: 'orchards', label: 'Unidades de Producción', icon: <LayoutGrid size={18} /> },
  { id: 'sanitary', label: 'Trazabilidad Sanitaria', icon: <Activity size={18} /> },
  { id: 'gis', label: 'Geovigilancia GIS', icon: <MapPin size={18} /> },
  { id: 'inspections', label: 'Inspecciones Técnicas', icon: <ClipboardCheck size={18} /> },
  { id: 'irrigation', label: 'Gestión de Agua', icon: <Droplets size={18} /> },
  { id: 'fumigation', label: 'Bitácora de Químicos', icon: <Bug size={18} /> },
  { id: 'evidence', label: 'Repositorio Digital', icon: <Camera size={18} /> },
  { id: 'reports', label: 'Auditoría y Reportes', icon: <FileBarChart size={18} /> },
  { id: 'users', label: 'Control de Acceso', icon: <Users size={18} /> },
];
