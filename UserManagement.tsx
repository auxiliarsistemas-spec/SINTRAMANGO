
import React, { useState } from 'react';
import { 
  Users, UserPlus, ShieldCheck, Mail, MoreHorizontal, 
  User, Shield, BadgeCheck, X, Clock, Plus, 
  Trash2, Edit3, ShieldAlert, Save, AlertCircle
} from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface Props {
  users: UserType[];
  onUpdateUsers: (users: UserType[]) => void;
  isDarkMode?: boolean;
}

const UserManagement: React.FC<Props> = ({ users, onUpdateUsers, isDarkMode }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [form, setForm] = useState<Partial<UserType>>({
    name: '',
    username: '',
    email: '',
    role: UserRole.OPERATOR,
    status: 'Activo'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      const updated = users.map(u => u.id === editingUser.id ? { ...editingUser, ...form } as UserType : u);
      onUpdateUsers(updated);
      setEditingUser(null);
    } else {
      const newUser: UserType = {
        ...form,
        id: `USR-${Date.now()}`,
      } as UserType;
      onUpdateUsers([newUser, ...users]);
    }
    setShowAddModal(false);
    setForm({ name: '', username: '', email: '', role: UserRole.OPERATOR, status: 'Activo' });
  };

  const handleDelete = (id: string) => {
    const user = users.find(u => u.id === id);
    if (user?.username === 'Gustavo') {
      alert("No se puede eliminar la cuenta de Superadministrador del sistema.");
      return;
    }
    if (confirm(`¿Está seguro de eliminar permanentemente al usuario "${user?.name}"? Esta acción requiere privilegios administrativos.`)) {
      onUpdateUsers(users.filter(u => u.id !== id));
    }
  };

  const openEdit = (user: UserType) => {
    setEditingUser(user);
    setForm(user);
    setShowAddModal(true);
  };

  return (
    <div className={`p-4 md:p-8 space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto pb-32 ${isDarkMode ? 'text-white' : ''}`}>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-[40px] border shadow-sm ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-5">
          <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-inner transition-colors ${
            isDarkMode ? 'bg-blue-900/40 text-blue-400 border border-blue-800' : 'bg-blue-50 text-blue-600 border border-blue-100'
          }`}>
            <Users size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight leading-none">Gestión de Acceso</h2>
            <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-2 ${isDarkMode ? 'text-green-500' : 'text-slate-500'}`}>Control Centralizado de Roles y Permisos</p>
          </div>
        </div>
        <button 
          onClick={() => { setEditingUser(null); setShowAddModal(true); }}
          className={`flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
            isDarkMode ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20' : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <UserPlus size={18} />
          Registrar Funcionario
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div key={user.id} className={`border rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="p-6 flex-1 space-y-6">
              <div className="flex justify-between items-start">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                  isDarkMode ? 'bg-black text-slate-800 group-hover:bg-green-600 group-hover:text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-600 group-hover:text-white'
                }`}>
                  <User size={28} />
                </div>
                <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${
                  user.status === 'Activo' 
                  ? (isDarkMode ? 'bg-green-950/40 text-green-400 border-green-800' : 'bg-green-50 text-green-700 border-green-200') 
                  : (isDarkMode ? 'bg-slate-950/40 text-slate-600 border-slate-800' : 'bg-slate-50 text-slate-500 border-slate-200')
                }`}>
                  {user.status}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-black uppercase tracking-tight">{user.name}</h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <Shield size={12} className={isDarkMode ? 'text-green-500' : 'text-blue-500'} />
                  <span className={`text-[10px] font-bold uppercase tracking-widest text-slate-500`}>{user.role}</span>
                </div>
                <p className="text-[9px] font-mono text-slate-400 mt-2">ID: {user.username}</p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-slate-400">
                  <Mail size={14} />
                  <span className="text-xs font-medium truncate">{user.email}</span>
                </div>
              </div>
            </div>

            <div className={`px-6 py-4 border-t flex items-center justify-between transition-colors ${
              isDarkMode ? 'bg-black/40 border-slate-800' : 'bg-slate-50 border-slate-100'
            }`}>
              <div className="flex gap-2">
                <button 
                  onClick={() => openEdit(user)}
                  className="p-2 bg-slate-200/50 hover:bg-blue-100 text-slate-600 hover:text-blue-600 rounded-lg transition-colors"
                >
                  <Edit3 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(user.id)}
                  className="p-2 bg-slate-200/50 hover:bg-red-100 text-slate-600 hover:text-red-600 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">Credencial Válida</span>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSave} className={`w-full max-w-lg rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in duration-300 ${isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-white'}`}>
            <div className="bg-slate-900 p-10 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">{editingUser ? 'Editar Funcionario' : 'Nuevo Funcionario'}</h3>
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mt-1">Nivel Operativo PSR SITRA</p>
              </div>
              <button type="button" onClick={() => setShowAddModal(false)}><X size={32} className="text-slate-500" /></button>
            </div>
            <div className="p-10 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nombre Completo</label>
                  <input required type="text" className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50'}`} value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Usuario de Sistema</label>
                  <input required type="text" className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50'}`} value={form.username} onChange={e => setForm({...form, username: e.target.value})} disabled={!!editingUser} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Correo Institucional</label>
                <input required type="email" className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50'}`} value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Rol Asignado</label>
                  <select className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50'}`} value={form.role} onChange={e => setForm({...form, role: e.target.value as UserRole})}>
                    {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Estado de Cuenta</label>
                  <select className={`w-full p-4 rounded-2xl border outline-none font-bold text-sm ${isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50'}`} value={form.status} onChange={e => setForm({...form, status: e.target.value as any})}>
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </div>
              </div>
              <button className="w-full py-6 bg-slate-900 text-white rounded-[32px] font-black uppercase tracking-widest text-xs shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3">
                <Save size={20} />
                {editingUser ? 'Guardar Cambios' : 'Finalizar Registro'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className={`p-8 rounded-[40px] flex items-center justify-between border transition-colors ${
        isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-slate-900 text-slate-400 border-slate-800'
      }`}>
        <div className="flex items-center gap-4">
          <ShieldAlert size={24} className="text-amber-500" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-white">Nivel de Seguridad Administrativo</p>
            <p className="text-[9px] mt-1">Solo los Superadministradores pueden gestionar credenciales y niveles de acceso.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
