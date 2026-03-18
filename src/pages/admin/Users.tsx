import React, { useState, useEffect } from 'react';
import { BlogService, AuthService } from '../../services/blogService';

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'invite' | 'edit'>('invite');
  const [targetUserId, setTargetUserId] = useState<string | null>(null);
  const [userData, setUserData] = useState({ email: '', password: '', fullName: '', role: 'editor' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await BlogService.getProfiles();
    if (data) setUsers(data);
    setLoading(false);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (modalMode === 'invite') {
        const data = await AuthService.signUp(userData.email, userData.password);
        if (data && data.user) {
          await BlogService.updateProfile(data.user.id, { 
            full_name: userData.fullName,
            role: userData.role 
          });
        }
      } else if (targetUserId) {
        await BlogService.updateProfile(targetUserId, {
          full_name: userData.fullName,
          role: userData.role
        });
      }

      setShowModal(false);
      setUserData({ email: '', password: '', fullName: '', role: 'editor' });
      fetchUsers();
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar usuário');
    }
  };

  const openEditModal = (user: any) => {
    setModalMode('edit');
    setTargetUserId(user.id);
    setUserData({ 
      email: user.email || '', 
      password: '', // Não editamos senha aqui
      fullName: user.full_name || '', 
      role: user.role || 'editor' 
    });
    setShowModal(true);
  };

  const toggleRole = async (userId: string, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'editor' : 'admin';
    const success = await BlogService.updateProfile(userId, { role: newRole });
    if (success) {
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    }
  };

  const handleDelete = async (userId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.')) {
      try {
        const { error } = await BlogService.deleteUser(userId);
        if (error) throw error;
        setUsers(users.filter(u => u.id !== userId));
      } catch (err: any) {
        alert(err.message || 'Erro ao excluir usuário');
      }
    }
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Equipe & Usuários</h1>
          <p className="text-slate-500 dark:text-slate-400">Gerencie quem tem acesso ao painel administrativo.</p>
        </div>
        <button 
          onClick={() => {
            setModalMode('invite');
            setUserData({ email: '', password: '', fullName: '', role: 'editor' });
            setShowModal(true);
          }}
          className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
        >
          <span className="material-symbols-outlined">person_add</span>
          Novo Integrante
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-400">Usuário</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-400">Email</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-400">Função</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-400">Criado em</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-400 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <span className="material-symbols-outlined animate-spin text-4xl text-primary">sync</span>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-500">Nenhum usuário encontrado.</td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                          {user.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">{user.full_name || 'Sem nome'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                        user.role === 'admin' 
                          ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' 
                          : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => openEditModal(user)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                        title="Editar Usuário"
                      >
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button 
                        onClick={() => toggleRole(user.id, user.role)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-purple-50 hover:text-purple-600 transition-colors cursor-pointer"
                        title="Alternar Função"
                      >
                        <span className="material-symbols-outlined">shield_person</span>
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer"
                        title="Excluir Usuário"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Modal (Invite/Edit) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md scale-up overflow-hidden rounded-[2.5rem] bg-white p-8 shadow-2xl dark:bg-slate-900">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {modalMode === 'invite' ? 'Novo Integrante' : 'Editar Integrante'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {error && (
              <div className="mb-6 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-600 dark:bg-red-900/20">
                {error}
              </div>
            )}

            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">Nome Completo</label>
                <input 
                  type="text" 
                  required
                  value={userData.fullName}
                  onChange={(e) => setUserData({ ...userData, fullName: e.target.value })}
                  className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-5 py-3 outline-none focus:border-primary dark:border-slate-800 dark:bg-slate-800 dark:text-white transition-all"
                  placeholder="Nome do integrante"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">Email</label>
                <input 
                  type="email" 
                  required
                  disabled={modalMode === 'edit'}
                  value={userData.email}
                  onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                  className={`w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-5 py-3 outline-none focus:border-primary dark:border-slate-800 dark:bg-slate-800 dark:text-white transition-all ${modalMode === 'edit' ? 'opacity-60 cursor-not-allowed' : ''}`}
                  placeholder="email@tutopet.com.br"
                />
              </div>
              {modalMode === 'invite' && (
                <div>
                  <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">Senha Provisória</label>
                  <input 
                    type="password" 
                    required
                    value={userData.password}
                    onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                    className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-5 py-3 outline-none focus:border-primary dark:border-slate-800 dark:bg-slate-800 dark:text-white transition-all"
                  />
                </div>
              )}
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">Função</label>
                <select 
                  value={userData.role}
                  onChange={(e) => setUserData({ ...userData, role: e.target.value })}
                  className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-5 py-3 outline-none focus:border-primary dark:border-slate-800 dark:bg-slate-800 dark:text-white transition-all appearance-none"
                >
                  <option value="editor">Editor</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>

              <div className="mt-8 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-2xl border-2 border-slate-100 py-4 font-black transition-all hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 rounded-2xl bg-primary py-4 font-black text-white shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                >
                  {modalMode === 'invite' ? 'Criar Acesso' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
