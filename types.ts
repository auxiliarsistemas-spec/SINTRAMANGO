
export enum UserRole {
  SUPERADMIN = 'Superadministrador',
  OPERATOR = 'Operador de Campo',
  AUDITOR = 'Auditor Externo'
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  license?: string;
  email: string;
  status: 'Activo' | 'Inactivo';
  lastLogin?: string;
}

export interface UserSession {
  id: string;
  userId: string;
  username: string;
  startTime: string;
  endTime?: string;
  duration?: number; // en segundos
  deviceInfo: string;
  type: UserRole;
}

export interface SystemNotification {
  id: string;
  type: 'CREDENTIAL_REQUEST' | 'SYSTEM_ALERT' | 'SECURITY_WARNING';
  from: string;
  message: string;
  timestamp: string;
  read: boolean;
  details?: any;
}

export interface AuditLogEntry {
  id: string;
  userId: string;
  username: string;
  role: UserRole;
  action: string;
  module: string;
  timestamp: string;
  details: string;
  result: 'Éxito' | 'Error' | 'Advertencia';
}

export enum RiskLevel {
  LOW = 'Bajo',
  MEDIUM = 'Medio',
  HIGH = 'Alto',
  CRITICAL = 'Crítico'
}

export enum PointType {
  WATER = 'Fuente de Agua',
  ANIMAL = 'Presencia Animal',
  BOUNDARY = 'Colindancia',
  INSPECTION = 'Punto de Inspección',
  INCIDENT = 'Incidente Sanitario',
  INFRASTRUCTURE = 'Infraestructura',
  FUMIGATION = 'Fumigación'
}

export type SyncStatus = 'Pendiente' | 'Sincronizado' | 'Error';

export interface Evidence {
  id: string;
  url: string;
  fileName: string;
  fileType: 'image' | 'pdf';
  timestamp: string;
  uploadedBy: string;
  gps: { lat: number; lng: number };
  tags: string[];
}

export interface GeoPoint {
  id: string;
  type: PointType;
  latitude: number;
  longitude: number;
  risk: RiskLevel;
  timestamp: string;
  inspector: string;
  description: string;
  evidenceIds: string[];
  boundaryType?: string;
  accuracy?: number;
  photo?: string; // Base64 data
  status?: 'Completo' | 'Pendiente de evidencia';
  syncStatus: SyncStatus;
}

export interface FumigationRecord {
  id: string;
  date: string;
  product: string;
  activeIngredient: string;
  dose: string;
  reentryPeriod: string;
  responsible: string;
  evidenceId?: string;
  latitude: number;
  longitude: number;
  photo?: string; // Base64 data
  status?: 'Completo' | 'Pendiente de evidencia';
  syncStatus: SyncStatus;
}

export interface WaterRecord {
  id: string;
  source: string;
  method: string;
  qualityResult?: string;
  timestamp: string;
  latitude: number;
  longitude: number;
  description?: string;
  photo?: string; // Base64 data
  status?: 'Completo' | 'Pendiente de evidencia';
  syncStatus: SyncStatus;
}

export interface InspectionRecord {
  id: string;
  date: string;
  inspector: string;
  checklist: {
    hygiene: boolean;
    fences: boolean;
    waste: boolean;
    records: boolean;
  };
  notes: string;
  latitude: number;
  longitude: number;
  evidenceId?: string;
  photo?: string; // Base64 data
  status?: 'Completo' | 'Pendiente de evidencia';
  syncStatus: SyncStatus;
}

export enum OrchardStatus {
  ACTIVE = 'Activo',
  SUSPENDED = 'Suspendido',
  UNDER_REVIEW = 'En Revisión'
}

export enum CertType {
  ORGANIC = 'Orgánico',
  CONVENTIONAL = 'Convencional',
  TRANSITION = 'En Transición'
}

export interface Orchard {
  id: string;
  name: string;
  location: string;
  species: string;
  variety: string;
  owner: string;
  registrationNumber: string;
  surfaceHa: number;
  phenologicalStage: string;
  latitude: number;
  longitude: number;
  certification: CertType;
  status: OrchardStatus;
}

export interface AuditEntry {
  id: string;
  module: string;
  action: string;
  details: string;
  user: string;
  timestamp: string;
}

export interface SanitaryEvent {
  id: string;
  date: string;
  type: string;
  status: 'Cumple' | 'No Cumple';
  responsible: string;
  details: string;
  latitude?: number;
  longitude?: number;
}

export interface SanitaryCase {
  id: string;
  title: string;
  status: 'En Resolución' | 'Cerrado';
  priority: RiskLevel;
  openingDate: string;
  closingDate?: string;
  description: string;
  eventIds: string[];
  resolutionNotes?: string;
}
