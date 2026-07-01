import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API = 'http://localhost:3001';

const roleBadge: any = {
  admin: 'bg-purple-100 text-purple-700',
  member: 'bg-green-100 text-green-700',
  viewer: 'bg-gray-100 text-gray-600',
};

export default function DashboardPage({ onLogout }: { onLogout: () => void }) {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [team, setTeam] = useState<any>(null);
  const [msg, setMsg] = useState('');

  const [showInvite, setShowInvite] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('viewer');

  const [editingUser, setEditingUser] = useState<any>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('viewer');

  const fetchData = () => {
    axios.get(`${API}/dashboard/stats`).then(r => setStats(r.data));
    axios.get(`${API}/dashboard/team`).then(r => setTeam(r.data));
  };

  useEffect(() => { fetchData(); }, []);

  const showMsg = (text: string) => { setMsg(text); setTimeout(() => setMsg(''), 2500); };

  const handleInvite = async () => {
    if (!inviteName || !inviteEmail) return;
    try {
      const res = await axios.post(`${API}/dashboard/team/invite`, {
        name: inviteName, email: inviteEmail, role: inviteRole,
      });
      if (res.data.error) { showMsg('⛔ ' + res.data.error); return; }
      showMsg(`✓ ${inviteName} invited as ${inviteRole}`);
      setShowInvite(false);
      setInviteName(''); setInviteEmail(''); setInviteRole('viewer');
      fetchData();
    } catch { showMsg('⛔ Failed to invite user'); }
  };

  const openEdit = (member: any) => {
    if (!team.canEdit) { showMsg('⛔ Akses ditolak — role kamu tidak punya izin edit'); return; }
    setEditingUser(member);
    setEditName(member.name);
    setEditRole(member.role);
  };

  const handleSaveEdit = async () => {
    try {
      const res = await axios.put(`${API}/dashboard/team/${editingUser.id}`, {
        name: editName, role: editRole,
      });
      if (res.data.error) { showMsg('⛔ ' + res.data.error); return; }
      showMsg(`✓ ${editName} updated`);
      setEditingUser(null);
      fetchData();
    } catch { showMsg('⛔ Failed to update user'); }
  };

  const handleRemove = async (member: any) => {
    if (!team.canDelete) { showMsg('⛔ Akses ditolak — hanya admin yang bisa hapus user'); return; }
    try {
      const res = await axios.delete(`${API}/dashboard/team/${member.id}`);
      if (res.data.error) { showMsg('⛔ ' + res.data.error); return; }
      showMsg(`✓ ${member.name} removed`);
      fetchData();
    } catch { showMsg('⛔ Failed to remove user'); }
  };

  const initials = (name: string) => name?.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase() || 'U';

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 11) return 'Good morning';
    if (h < 15) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="w-48 bg-white border-r border-gray-200 p-4 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #4A8EC2, #1A4F7A)' }}>F</div>
          <div>
            <p className="font-semibold text-gray-800 text-sm leading-tight">FlowSaaS</p>
            <p className="text-[10px] text-gray-400 tracking-wide leading-tight">DASHBOARD</p>
          </div>
        </div>
        {['Dashboard','Users','Billing','Settings'].map(item => (
          <div key={item} className={`px-3 py-2 rounded-lg text-sm cursor-pointer ${item==='Dashboard'?'bg-gray-100 text-gray-800 font-medium':'text-gray-500 hover:bg-gray-50'}`}>
            {item}
          </div>
        ))}
        <div className="mt-auto">
          <div className="text-xs text-gray-500 mb-1">{user?.name}</div>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleBadge[user?.role]}`}>
            {user?.role}
          </span>
          <button onClick={onLogout} className="block mt-2 text-xs text-gray-400 hover:text-gray-600">Keluar</button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">

        {/* Top header bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div className="relative flex-1 max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              placeholder="Search anything..."
              className="w-full bg-gray-100 rounded-lg pl-9 pr-12 py-2 text-sm border-none focus:outline-none focus:ring-1 focus:ring-gray-300"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 bg-white border border-gray-200 rounded px-1.5 py-0.5">⌘K</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => team?.canInvite ? setShowInvite(true) : showMsg('⛔ Akses ditolak — hanya admin yang bisa invite')}
              className="flex items-center gap-1.5 text-white text-sm px-4 py-2 rounded-lg font-medium"
              style={{ background: 'linear-gradient(135deg, #4A8EC2, #1A4F7A)' }}
            >
              <span>+</span> New invite
            </button>
            <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 text-base">🌙</button>
            <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 text-base">🎨</button>
            <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 text-base relative">
              🔔
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold"
              style={{ background: 'linear-gradient(135deg, #4A8EC2, #1A4F7A)' }}
            >
              {initials(user?.name)}
            </div>
          </div>
        </div>

        <div className="p-6">

          {msg && <div className="text-sm px-3 py-1.5 bg-gray-100 rounded-lg text-gray-700 mb-4 inline-block">{msg}</div>}

          {/* Hero gradient header with stat cards */}
          <div
            className="rounded-2xl p-6 mb-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #4A8EC2 0%, #2E6FA3 30%, #1A4F7A 65%, #071A3E 100%)',
            }}
          >
            <div
              style={{
                position: 'absolute', inset: 0, opacity: 0.15,
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />
            <div className="relative">
              <h1 className="text-2xl font-semibold text-white mb-1">{greeting()}, {user?.name?.split(' ')[0] || 'there'}</h1>
              <p className="text-sm text-white/80 mb-5">Here's what's happening with your product today.</p>

              {stats && (
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: 'MRR', value: stats.mrr === 'hidden' ? '—' : `$${stats.mrr.toLocaleString()}`, change: '+12.4%', icon: '⚡' },
                    { label: 'Total users', value: stats.totalUsers.toLocaleString(), change: '+8.2%', icon: '👥' },
                    { label: 'Active tenants', value: stats.activeTenants, change: '+24.1%', icon: '🚀' },
                    { label: 'Churn rate', value: `${stats.churnRate}%`, change: '+0.02%', icon: '📈' },
                  ].map(s => (
                    <div
                      key={s.label}
                      className="rounded-xl p-4"
                      style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}
                    >
                      <p className="text-xs text-white/75 mb-2 flex items-center gap-1.5">
                        <span>{s.icon}</span>{s.label}
                      </p>
                      <p className="text-xl font-semibold text-white mb-1">{s.value}</p>
                      <p className="text-xs text-green-300">↗ {s.change} vs last month</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {team && (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
                <h2 className="text-sm font-medium text-gray-700">Team members</h2>
                <button
                  onClick={() => team.canInvite ? setShowInvite(true) : showMsg('⛔ Akses ditolak — hanya admin yang bisa invite')}
                  className={`text-xs px-3 py-1 border rounded-lg ${team.canInvite?'border-gray-300 text-gray-700 hover:bg-gray-50':'border-gray-200 text-gray-300 cursor-not-allowed'}`}>
                  + Invite user
                </button>
              </div>
              <table className="w-full text-sm">
                <thead><tr className="text-xs text-gray-500 border-b border-gray-100">
                  {['Name','Email','Role','Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-2 font-medium">{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {team.members.map((m: any) => (
                    <tr key={m.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-gray-800">{m.name}</td>
                      <td className="px-4 py-2.5 text-gray-500">{m.email}</td>
                      <td className="px-4 py-2.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleBadge[m.role]}`}>{m.role}</span>
                      </td>
                      <td className="px-4 py-2.5 flex gap-2">
                        <button onClick={() => openEdit(m)}
                          className={`text-xs px-2 py-1 border rounded ${team.canEdit?'border-gray-300 text-gray-600 hover:bg-gray-50':'border-gray-200 text-gray-300 cursor-not-allowed'}`}>Edit</button>
                        <button onClick={() => handleRemove(m)}
                          className={`text-xs px-2 py-1 border rounded ${team.canDelete?'border-red-200 text-red-500 hover:bg-red-50':'border-gray-200 text-gray-300 cursor-not-allowed'}`}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showInvite && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="bg-white rounded-xl p-5 w-80">
            <p className="text-sm font-medium text-gray-800 mb-3">Invite new user</p>
            <div className="flex flex-col gap-2 mb-4">
              <input value={inviteName} onChange={e => setInviteName(e.target.value)}
                placeholder="Nama lengkap"
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
              <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}
                placeholder="Email"
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
              <select value={inviteRole} onChange={e => setInviteRole(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option value="admin">Admin</option>
                <option value="member">Member</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowInvite(false)}
                className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm">Cancel</button>
              <button onClick={handleInvite}
                className="flex-1 bg-gray-900 text-white py-2 rounded-lg text-sm">Invite</button>
            </div>
          </div>
        </div>
      )}

      {editingUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="bg-white rounded-xl p-5 w-80">
            <p className="text-sm font-medium text-gray-800 mb-3">Edit user</p>
            <div className="flex flex-col gap-2 mb-4">
              <input value={editName} onChange={e => setEditName(e.target.value)}
                placeholder="Nama lengkap"
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
              <select value={editRole} onChange={e => setEditRole(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option value="admin">Admin</option>
                <option value="member">Member</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditingUser(null)}
                className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm">Cancel</button>
              <button onClick={handleSaveEdit}
                className="flex-1 bg-gray-900 text-white py-2 rounded-lg text-sm">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}