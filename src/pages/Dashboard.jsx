import React, { useEffect, useState } from 'react';
import { CheckCircle, Clock, Target, ArrowRight, TrendingUp, Zap, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [greeting, setGreeting] = useState('Selamat Datang');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Selamat Pagi');
        else if (hour < 18) setGreeting('Selamat Siang');
        else setGreeting('Selamat Malam');
    }, []);

    return (
        <div className="flex flex-col gap-6">
            {/* Hero Section */}
            <header className="flex justify-between items-center bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/50 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-full blur-3xl -z-10 transition-all group-hover:scale-110"></div>

                <div className="z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider">Premium Member</span>
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                        {greeting}, <span className="text-gradient">Mahasiswa!</span> 👋
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '1.1rem' }}>Siap menjemput karier impianmu hari ini?</p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate('/analysis')}
                    style={{ padding: '1rem 2rem', fontSize: '1.1rem', boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.4)' }}
                >
                    Mulai Tes Baru <ArrowRight size={20} />
                </button>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>

                {/* Kesiapan Kerja Card (Circular Progress) */}
                <div className="card cursor-pointer hover:shadow-xl transition-all duration-300 group" onClick={() => navigate('/development')}>
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="p-3 bg-blue-100/50 rounded-2xl w-fit mb-4 text-blue-600 group-hover:scale-110 transition-transform">
                                <Zap size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Kesiapan Kerja</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Profil kamu hampir lengkap!</p>
                        </div>

                        {/* Circular Progress SVG */}
                        <div className="relative w-20 h-20 flex items-center justify-center">
                            <svg className="w-full h-full" viewBox="0 0 36 36">
                                <path
                                    className="text-gray-200"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                />
                                <path
                                    className="text-indigo-600 drop-shadow-md"
                                    strokeDasharray="75, 100"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round" // Smooth ends
                                />
                            </svg>
                            <span className="absolute text-sm font-bold text-indigo-700">75%</span>
                        </div>
                    </div>
                </div>

                {/* Tes Terakhir Card */}
                <div className="card cursor-pointer hover:shadow-xl transition-all duration-300 group" onClick={() => navigate('/test-runner?id=2')}>
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="p-3 bg-pink-100/50 rounded-2xl w-fit mb-4 text-pink-600 group-hover:scale-110 transition-transform">
                                <Clock size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Aktivitas Terakhir</h3>
                            <p style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.25rem' }}>Psikotes - Logika</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>2 hari yang lalu</p>
                        </div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 600, background: 'var(--primary-light)', padding: '0.5rem 1rem', borderRadius: '12px' }}>Lihat Hasil</span>
                    </div>
                </div>

                {/* Target Karier Card */}
                <div className="card cursor-pointer hover:shadow-xl transition-all duration-300 group" onClick={() => navigate('/jobs')}>
                    <div className="flex flex-col h-full justify-between">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="p-3 bg-emerald-100/50 rounded-2xl w-fit mb-4 text-emerald-600 group-hover:scale-110 transition-transform">
                                    <Target size={24} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Target Karier</h3>
                                <p style={{ fontWeight: 600, fontSize: '1.1rem', marginTop: '0.25rem' }}>Software Engineer</p>
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <span className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-xs font-semibold text-gray-600 shadow-sm">Tech</span>
                            <span className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-xs font-semibold text-gray-600 shadow-sm">Coding</span>
                            <span className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-xs font-semibold text-gray-600 shadow-sm">+2</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recommended Actions */}
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles className="text-yellow-500" fill="currentColor" /> Rekomendasi Untukmu
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <div className="card flex gap-6 items-center cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-blue-500" onClick={() => navigate('/cv-builder')}>
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                        <CheckCircle size={32} className="text-blue-600" />
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Lengkapi Profil CV</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Tambahkan pengalaman organisasi agar CV-mu makin dilirik rekruter.</p>
                    </div>
                </div>

                <div className="card flex gap-6 items-center cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-pink-500" onClick={() => navigate('/test-runner?id=3')}>
                    <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center shrink-0">
                        <TrendingUp size={32} className="text-pink-600" />
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Latihan Tes Matematika</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Skor numerikmu bisa ditingkatkan. Yuk latihan 5 menit!</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
