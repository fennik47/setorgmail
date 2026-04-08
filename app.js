import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Send, Wallet, Settings, ClipboardList, 
  CheckCircle, XCircle, Clock, Users, TrendingUp, Plus, 
  Trash2, LogOut, ShieldCheck, User as UserIcon, 
  Banknote, Mail, Lock, Eye, EyeOff, ArrowRight, 
  AlertCircle, ChevronRight, Search, Filter
} from 'lucide-react';

// --- DATA INITIAL (Simulasi Database) ---
const INITIAL_MISSIONS = [
  { id: 1, title: 'Misi Gmail Tua 2020', rules: 'Akun tahun 2020 ke bawah, verifikasi nomor aktif.', target: 50, end: '2024-12-31', status: 'aktif' },
  { id: 2, title: 'Misi Gmail Fresh Indo', rules: 'Akun baru dibuat, IP Indonesia, verifikasi HP.', target: 100, end: '2024-11-15', status: 'aktif' }
];

const INITIAL_DEPOSITS = [
  { id: 1, user: 'penyetor_pro', email: 'user1@gmail.com', pass: 'secret123', status: 'pending', date: '2024-04-08 10:00', amount: 0 },
  { id: 2, user: 'penyetor_pro', email: 'user2@gmail.com', pass: 'pass456', status: 'acc', date: '2024-04-07 14:20', amount: 5000 },
];

export default function App() {
  // --- STATE MANAGEMENT ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [rate, setRate] = useState(5000);
  const [showPassword, setShowPassword] = useState(false);
  
  // User Data State
  const [userProfile, setUserProfile] = useState({
    username: 'penyetor_pro',
    saldo: 25000,
    bank: 'BCA',
    noRek: '8872110022',
    namaRek: 'Ahmad User'
  });

  // Data Lists
  const [deposits, setDeposits] = useState(INITIAL_DEPOSITS);
  const [missions, setMissions] = useState(INITIAL_MISSIONS);
  const [withdrawals, setWithdrawals] = useState([
    { id: 1, amount: 50000, status: 'sukses', date: '2024-04-01' }
  ]);

  // --- LOGIC HANDLERS ---
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setActiveTab(role === 'admin' ? 'admin-overview' : 'dashboard');
  };

  const handleDeposit = (e) => {
    e.preventDefault();
    const textArea = e.target.accounts.value;
    const lines = textArea.split('\n').filter(line => line.trim() !== '');
    
    const newItems = lines.map((line, index) => {
      const [email, pass] = line.split('|');
      return {
        id: Date.now() + index,
        user: userProfile.username,
        email: email || 'invalid@gmail.com',
        pass: pass || 'no-pass',
        status: 'pending',
        date: new Date().toLocaleString(),
        amount: 0
      };
    });

    setDeposits([...newItems, ...deposits]);
    e.target.reset();
    alert(`Berhasil setor ${newItems.length} akun! Menunggu validasi admin.`);
    setActiveTab('dashboard');
  };

  const handleAdminAction = (id, action) => {
    setDeposits(prev => prev.map(d => {
      if (d.id === id) {
        if (action === 'acc' && d.status !== 'acc') {
          setUserProfile(u => ({ ...u, saldo: u.saldo + rate }));
          return { ...d, status: 'acc', amount: rate };
        }
        return { ...d, status: action };
      }
      return d;
    }));
  };

  // --- COMPONENTS ---

  const SidebarItem = ({ id, icon: Icon, label }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center space-x-3 p-3.5 rounded-2xl transition-all ${
        activeTab === id 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'
      }`}
    >
      <Icon size={20} />
      <span className="font-semibold text-sm">{label}</span>
    </button>
  );

  // 1. AUTH VIEW
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full bg-white rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white">
          <div className="md:w-1/2 bg-indigo-600 p-12 text-white flex flex-col justify-between relative">
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-12">
                <ShieldCheck size={32} />
                <h1 className="text-2xl font-black">G-DEPOSIT</h1>
              </div>
              <h2 className="text-3xl font-bold mb-6">Sistem Setoran Gmail Aman & Terpercaya.</h2>
              <ul className="space-y-4 text-indigo-100">
                <li className="flex items-center space-x-2"><CheckCircle2 size={18}/> <span>Validasi Akun Real-time</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 size={18}/> <span>WD Langsung ke Rekening</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 size={18}/> <span>Bonus Misi Harian</span></li>
              </ul>
            </div>
            <p className="text-xs text-indigo-300">© 2024 Gmail System Indonesia</p>
          </div>
          <div className="md:w-1/2 p-12 bg-white">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-800">{authView === 'login' ? 'Masuk Ke Panel' : 'Buat Akun Penyetor'}</h3>
              <p className="text-slate-500 text-sm">Gunakan akses akun Anda untuk melanjutkan.</p>
            </div>
            <form className="space-y-4" onSubmit={handleLogin}>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Role Akses</label>
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold text-indigo-600"
                >
                  <option value="user">Sebagai User (Penyetor)</option>
                  <option value="admin">Sebagai Administrator</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase">Username / Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-slate-300" size={18} />
                  <input type="text" placeholder="Masukkan username" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-slate-300" size={18} />
                  <input type={showPassword ? "text" : "password"} placeholder="••••••••" className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-slate-300">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-100 mt-4 flex justify-center items-center space-x-2">
                <span>{authView === 'login' ? 'Masuk Sekarang' : 'Daftar Akun'}</span>
                <ArrowRight size={18} />
              </button>
            </form>
            <p className="mt-8 text-center text-sm text-slate-500">
              {authView === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}
              <button onClick={() => setAuthView(authView === 'login' ? 'register' : 'login')} className="ml-2 font-bold text-indigo-600 uppercase text-xs tracking-wider">
                {authView === 'login' ? 'Daftar' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. DASHBOARD VIEW (AFTER LOGIN)
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col fixed h-full z-20">
        <div className="p-8">
          <div className="flex items-center space-x-3 mb-10">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <ShieldCheck size={24} />
            </div>
            <span className="font-black text-xl tracking-tight">G-DEPOSIT</span>
          </div>
          
          <nav className="space-y-2">
            <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Menu Utama</p>
            {role === 'user' ? (
              <>
                <SidebarItem id="dashboard" icon={LayoutDashboard} label="Beranda" />
                <SidebarItem id="setor" icon={Send} label="Setor Akun" />
                <SidebarItem id="misi" icon={ClipboardList} label="Misi Aktif" />
                <SidebarItem id="tarik" icon={Wallet} label="Tarik Saldo" />
                <SidebarItem id="profil" icon={UserIcon} label="Data Bank" />
              </>
            ) : (
              <>
                <SidebarItem id="admin-overview" icon={LayoutDashboard} label="Statistik Admin" />
                <SidebarItem id="admin-validasi" icon={CheckCircle} label="Validasi Setoran" />
                <SidebarItem id="admin-wd" icon={Banknote} label="Konfirmasi WD" />
                <SidebarItem id="admin-misi" icon={Plus} label="Kelola Misi" />
                <SidebarItem id="admin-rate" icon={Settings} label="Rate Harga" />
              </>
            )}
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-slate-50">
           <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center space-x-3 text-red-500 font-bold p-3 hover:bg-red-50 rounded-xl transition-all">
              <LogOut size={20} />
              <span className="text-sm">Log Out</span>
           </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 lg:ml-72 p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 capitalize">Halo, {role === 'admin' ? 'Admin System' : userProfile.username}</h2>
            <p className="text-slate-500 text-sm italic">Selamat datang kembali di panel kendali.</p>
          </div>
          <div className="flex items-center bg-white p-2 pr-6 rounded-2xl shadow-sm border border-slate-100">
             <div className="bg-green-100 text-green-600 p-2 rounded-xl mr-4">
                <Wallet size={20} />
             </div>
             <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Saldo Tersedia</p>
                <p className="text-lg font-black text-indigo-600">Rp {userProfile.saldo.toLocaleString()}</p>
             </div>
          </div>
        </div>

        {/* Content Render */}
        <div className="animate-in fade-in duration-500">
          
          {/* USER: DASHBOARD */}
          {activeTab === 'dashboard' && role === 'user' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-4">Setoran Pending</p>
                   <div className="flex items-end justify-between">
                      <h4 className="text-4xl font-black">{deposits.filter(d => d.status === 'pending').length}</h4>
                      <Clock className="text-amber-400 mb-1" size={24} />
                   </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-4">Total Di-ACC</p>
                   <div className="flex items-end justify-between">
                      <h4 className="text-4xl font-black text-green-600">{deposits.filter(d => d.status === 'acc').length}</h4>
                      <CheckCircle className="text-green-500 mb-1" size={24} />
                   </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-4">Total Penarikan</p>
                   <div className="flex items-end justify-between">
                      <h4 className="text-4xl font-black text-indigo-600">{withdrawals.length}</h4>
                      <Banknote className="text-indigo-500 mb-1" size={24} />
                   </div>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                  <h3 className="font-bold">Riwayat Setoran Terbaru</h3>
                  <button onClick={() => setActiveTab('setor')} className="text-xs font-bold text-indigo-600 hover:underline">Setor Akun Lagi</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                      <tr>
                        <th className="px-6 py-4">Data Gmail</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Pendapatan</th>
                        <th className="px-6 py-4">Tanggal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {deposits.map(dep => (
                        <tr key={dep.id} className="hover:bg-slate-50/50">
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-slate-700">{dep.email}</p>
                            <p className="text-[10px] text-slate-400 font-mono">pass: {dep.pass}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                              dep.status === 'acc' ? 'bg-green-100 text-green-600' :
                              dep.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'
                            }`}>
                              {dep.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-bold text-sm">
                            {dep.amount > 0 ? `Rp ${dep.amount.toLocaleString()}` : '-'}
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-400">{dep.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* USER: SETOR AKUN */}
          {activeTab === 'setor' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <div className="mb-8">
                   <h3 className="text-2xl font-bold mb-2">Setor Akun Gmail Massal</h3>
                   <p className="text-sm text-slate-500">Gunakan format <span className="font-mono bg-slate-100 px-1 py-0.5 rounded text-indigo-600">email|password</span>. Pisahkan per baris.</p>
                </div>
                <form onSubmit={handleDeposit} className="space-y-6">
                   <textarea 
                    name="accounts"
                    rows="10"
                    placeholder="example1@gmail.com|pass123&#10;example2@gmail.com|pass456"
                    className="w-full p-6 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:border-indigo-500 focus:bg-white transition-all outline-none font-mono text-sm"
                    required
                   ></textarea>
                   <div className="flex items-center space-x-4 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                      <TrendingUp size={24} className="text-indigo-600" />
                      <div>
                        <p className="text-xs font-bold text-indigo-700 uppercase tracking-widest">Rate Saat Ini</p>
                        <p className="text-lg font-black text-indigo-800 tracking-tighter">Rp {rate.toLocaleString()} / Akun ACC</p>
                      </div>
                   </div>
                   <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex justify-center items-center space-x-2">
                      <Send size={20} />
                      <span>Kirim Setoran Sekarang</span>
                   </button>
                </form>
              </div>
            </div>
          )}

          {/* ADMIN: VALIDASI */}
          {activeTab === 'admin-validasi' && role === 'admin' && (
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
               <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                  <h3 className="text-xl font-bold">Antrian Validasi Akun</h3>
                  <div className="flex space-x-3">
                     <span className="bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-xs font-bold">
                        {deposits.filter(d => d.status === 'pending').length} Menunggu
                     </span>
                  </div>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                       <tr>
                          <th className="px-8 py-5">User & Waktu</th>
                          <th className="px-8 py-5">Credential (E|P)</th>
                          <th className="px-8 py-5 text-center">Aksi</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {deposits.map(dep => (
                         <tr key={dep.id} className="hover:bg-slate-50/50 group">
                            <td className="px-8 py-5">
                               <p className="font-bold text-indigo-600">@{dep.user}</p>
                               <p className="text-[10px] text-slate-400 uppercase font-bold">{dep.date}</p>
                            </td>
                            <td className="px-8 py-5">
                               <div className="bg-slate-100 p-2.5 rounded-xl font-mono text-xs flex items-center justify-between">
                                  <span>{dep.email} | {dep.pass}</span>
                                  <button onClick={() => {navigator.clipboard.writeText(`${dep.email}|${dep.pass}`); alert('Disalin!');}} className="text-indigo-400 hover:text-indigo-600 ml-2">Copy</button>
                               </div>
                            </td>
                            <td className="px-8 py-5">
                               {dep.status === 'pending' ? (
                                 <div className="flex justify-center space-x-2">
                                    <button 
                                      onClick={() => handleAdminAction(dep.id, 'acc')}
                                      className="bg-green-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-600 transition-all shadow-md shadow-green-100"
                                    >ACC</button>
                                    <button 
                                      onClick={() => handleAdminAction(dep.id, 'tolak')}
                                      className="bg-red-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition-all shadow-md shadow-red-100"
                                    >TOLAK</button>
                                 </div>
                               ) : (
                                 <div className="text-center">
                                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${dep.status === 'acc' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                                       {dep.status}
                                    </span>
                                 </div>
                               )}
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>
          )}

          {/* ADMIN: RATE HARGA */}
          {activeTab === 'admin-rate' && role === 'admin' && (
            <div className="max-w-xl mx-auto bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
               <div className="bg-indigo-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-indigo-600 shadow-inner">
                  <TrendingUp size={40} />
               </div>
               <h3 className="text-2xl font-bold mb-2">Pengaturan Rate Harga</h3>
               <p className="text-sm text-slate-500 mb-10">Tentukan harga per 1 akun Gmail yang berhasil di-ACC.</p>
               
               <div className="space-y-6 text-left">
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Rate Berlaku (IDR)</label>
                     <div className="relative">
                        <span className="absolute left-5 top-4 font-black text-slate-400">Rp</span>
                        <input 
                          type="number" 
                          value={rate}
                          onChange={(e) => setRate(parseInt(e.target.value))}
                          className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-3xl text-3xl font-black focus:border-indigo-500 outline-none transition-all"
                        />
                     </div>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start space-x-3">
                     <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                     <p className="text-xs text-amber-700 leading-relaxed font-medium">Perubahan rate akan berdampak langsung pada setoran berikutnya. Setoran yang sudah divalidasi tidak akan berubah nominalnya.</p>
                  </div>
                  <button onClick={() => alert('Rate diperbarui!')} className="w-full bg-indigo-600 text-white font-bold py-4 rounded-3xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
                     Simpan & Terapkan Rate
                  </button>
               </div>
            </div>
          )}

          {/* MISI LIST (SHARED VIEW) */}
          {(activeTab === 'misi' || activeTab === 'admin-misi') && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                 <h3 className="text-xl font-bold">Misi Pengerjaan Gmail</h3>
                 {role === 'admin' && (
                   <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold flex items-center space-x-2">
                      <Plus size={18} /> <span>Tambah Misi</span>
                   </button>
                 )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {missions.map(m => (
                    <div key={m.id} className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm group hover:border-indigo-100 transition-all">
                       <div className="flex justify-between items-start mb-6">
                          <div className="bg-indigo-50 text-indigo-600 p-3 rounded-2xl">
                             <ClipboardList size={24} />
                          </div>
                          <span className="text-[10px] font-bold px-2 py-1 bg-green-50 text-green-600 rounded-lg uppercase tracking-wider">{m.status}</span>
                       </div>
                       <h4 className="text-lg font-bold mb-3 group-hover:text-indigo-600 transition-colors">{m.title}</h4>
                       <p className="text-xs text-slate-400 leading-relaxed mb-8">{m.rules}</p>
                       <div className="flex items-center justify-between pt-6 border-t border-slate-50 text-[10px] font-bold uppercase text-slate-400 tracking-widest">
                          <span className="flex items-center"><Users size={12} className="mr-1"/> {m.target} Akun</span>
                          <span className="flex items-center"><Clock size={12} className="mr-1"/> {m.end}</span>
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          )}

          {/* FALLBACK INFO */}
          {['tarik', 'profil', 'admin-overview', 'admin-wd'].includes(activeTab) && (
            <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-slate-200">
               <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                  <ShieldCheck size={40} />
               </div>
               <h3 className="text-xl font-bold text-slate-700 mb-2 font-mono">MODUL_DIKEMBANGKAN</h3>
               <p className="text-slate-400 text-sm italic">Halaman "{activeTab}" sedang dalam proses integrasi database backend.</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

// --- HELPER COMPONENT ---
const CheckCircle2 = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
);
