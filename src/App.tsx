import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Activity, Calendar, Building2, CheckCircle2 } from 'lucide-react';

const data = [
  { name: 'Jan', kegiatan: 1 },
  { name: 'Feb', kegiatan: 3 },
  { name: 'Mar', kegiatan: 2 },
  { name: 'Apr', kegiatan: 5 },
  { name: 'Mei', kegiatan: 4 },
  { name: 'Jun', kegiatan: 6 },
  { name: 'Jul', kegiatan: 2 },
  { name: 'Ags', kegiatan: 8 },
  { name: 'Sep', kegiatan: 4 },
  { name: 'Okt', kegiatan: 5 },
  { name: 'Nov', kegiatan: 7 },
  { name: 'Des', kegiatan: 9 },
];

function App() {
  const [formData, setFormData] = useState({
    nama: '',
    tujuan: '',
    bentuk: '',
    metode: '',
    materi: '',
    sasaran: '',
    jadwal: '',
    frekuensi: '',
    biaya: '',
    indikator: ''
  });

  const [activities, setActivities] = useState([
    {
      nama: 'Literasi Perbankan Syariah',
      tujuan: 'Meningkatkan pemahaman',
      bentuk: 'Sosialisasi Offline',
      metode: 'Tatap Muka',
      materi: 'Produk Tabungan',
      sasaran: '100 Orang',
      jadwal: 'Januari / Mataram',
      frekuensi: '1 Kali',
      biaya: '',
      indikator: ''
    }
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama) return; // Validasi sederhana agar nama tidak kosong
    setActivities([...activities, formData]);
    setFormData({
      nama: '',
      tujuan: '',
      bentuk: '',
      metode: '',
      materi: '',
      sasaran: '',
      jadwal: '',
      frekuensi: '',
      biaya: '',
      indikator: ''
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-700 to-cyan-500 rounded-2xl p-6 md:p-10 text-white shadow-lg">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">Dashboard Rencana Kegiatan Literasi Keuangan</h1>
          <p className="text-blue-100 text-sm md:text-base">Aplikasi Siap Digunakan Sesuai Format POJK</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-sm font-medium">Total Kegiatan</span>
              <Activity className="text-blue-600" size={20} />
            </div>
            <h3 className="text-3xl font-bold text-blue-700">{activities.length}</h3>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-sm font-medium">Status</span>
              <CheckCircle2 className="text-emerald-500" size={20} />
            </div>
            <h3 className="text-2xl font-bold text-emerald-600">Aktif</h3>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-sm font-medium">Tahun</span>
              <Calendar className="text-indigo-500" size={20} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800">2026</h3>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-sm font-medium">Instansi</span>
              <Building2 className="text-cyan-600" size={20} />
            </div>
            <h3 className="text-xl font-bold text-teal-800">Bank NTB Syariah</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Input */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 md:p-8 shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Form Input Rencana Kegiatan</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="nama" value={formData.nama} onChange={handleChange} placeholder="Nama Kegiatan" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="tujuan" value={formData.tujuan} onChange={handleChange} placeholder="Tujuan Kegiatan" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="bentuk" value={formData.bentuk} onChange={handleChange} placeholder="Bentuk Pelaksanaan" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="metode" value={formData.metode} onChange={handleChange} placeholder="Metode Pelaksanaan" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="materi" value={formData.materi} onChange={handleChange} placeholder="Materi" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="sasaran" value={formData.sasaran} onChange={handleChange} placeholder="Sasaran/Jumlah Peserta" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="jadwal" value={formData.jadwal} onChange={handleChange} placeholder="Jadwal/Wilayah" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="frekuensi" value={formData.frekuensi} onChange={handleChange} placeholder="Frekuensi Pelaksanaan" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="biaya" value={formData.biaya} onChange={handleChange} placeholder="Sumber dan Jumlah Biaya" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
                <input type="text" name="indikator" value={formData.indikator} onChange={handleChange} placeholder="Indikator dan Evaluasi" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400" />
              </div>
              <div className="pt-4">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-sm hover:shadow-md active:scale-95 flex items-center gap-2">
                  <CheckCircle2 size={18} />
                  Simpan Kegiatan
                </button>
              </div>
            </form>
          </div>

          {/* Chart Section */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Grafik Kegiatan 2026</h2>
            <div className="flex-1 w-full min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="kegiatan" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">Data Rencana Kegiatan</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 font-bold tracking-wider">No</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Nama Kegiatan</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Tujuan</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Bentuk</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Metode</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Materi</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Peserta</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Jadwal</th>
                  <th className="px-6 py-4 font-bold tracking-wider">Frekuensi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activities.map((activity, index) => (
                  <tr key={index} className="bg-white hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{index + 1}</td>
                    <td className="px-6 py-4 text-slate-700 font-medium whitespace-nowrap">{activity.nama}</td>
                    <td className="px-6 py-4 text-slate-600">{activity.tujuan}</td>
                    <td className="px-6 py-4 text-slate-600">{activity.bentuk}</td>
                    <td className="px-6 py-4 text-slate-600">{activity.metode}</td>
                    <td className="px-6 py-4 text-slate-600">{activity.materi}</td>
                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{activity.sasaran}</td>
                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{activity.jadwal}</td>
                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{activity.frekuensi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default App;
