import React, { useState } from 'react';
import { BookOpen, Map, Video, CheckCircle, ExternalLink, PlayCircle, FileText } from 'lucide-react';

const Development = () => {
    // State for Roadmap to allow interactivity
    const [roadmap, setRoadmap] = useState([
        {
            title: "Tahap 1: Fondasi Karier",
            desc: "Kenali potensi diri dan bangun branding profesional awal.",
            items: [
                { id: 1, label: "Selesaikan Tes Minat Bakat (RIASEC)", done: true },
                { id: 2, label: "Buat CV ATS Friendly Pertama", done: true },
                { id: 3, label: "Optimalkan Profil LinkedIn", done: false },
            ]
        },
        {
            title: "Tahap 2: Pengembangan Skill",
            desc: "Tingkatkan hard skill dan soft skill sesuai target karier.",
            items: [
                { id: 4, label: "Ikuti Bootcamp / Kursus Online", done: false },
                { id: 5, label: "Bangun Portofolio Project", done: false },
                { id: 6, label: "Latihan Public Speaking", done: false },
            ]
        },
        {
            title: "Tahap 3: Persiapan Kerja",
            desc: "Simulasi rekrutmen dan strategi melamar kerja.",
            items: [
                { id: 7, label: "Latihan Psikotes Logika & Numerik", done: false },
                { id: 8, label: "Simulasi Interview HRD & User", done: false },
                { id: 9, label: "Kirim Lamaran ke 5+ Perusahaan", done: false },
            ]
        }
    ]);

    const toggleItem = (phaseIdx, itemId) => {
        const newRoadmap = [...roadmap];
        const phase = newRoadmap[phaseIdx];
        const item = phase.items.find(i => i.id === itemId);
        if (item) item.done = !item.done;
        setRoadmap(newRoadmap);
    };

    // Functional Resources with real Search Links
    const resources = [
        {
            category: "Artikel & Panduan",
            icon: <BookOpen size={24} className="text-blue-500" />,
            items: [
                { title: "Panduan Menulis Cover Letter", type: "article", url: "https://www.google.com/search?q=cara+menulis+cover+letter+yang+baik" },
                { title: "50 Pertanyaan Interview Tersulit", type: "article", url: "https://www.google.com/search?q=pertanyaan+interview+tersulit+dan+jawabannya" },
                { title: "Tips Negosiasi Gaji", type: "article", url: "https://www.google.com/search?q=tips+negosiasi+gaji+fresh+graduate" }
            ]
        },
        {
            category: "Video Course Gratis",
            icon: <Video size={24} className="text-red-500" />,
            items: [
                { title: "Tutorial Excel untuk Admin", type: "video", url: "https://www.youtube.com/results?search_query=tutorial+excel+untuk+admin+pemula" },
                { title: "Dasar Digital Marketing", type: "video", url: "https://www.youtube.com/results?search_query=belajar+digital+marketing+dasar" },
                { title: "Pengenalan Coding Python", type: "video", url: "https://www.youtube.com/results?search_query=belajar+python+untuk+pemula+indonesia" }
            ]
        }
    ];

    return (
        <div className="flex flex-col gap-8">
            <header>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Pengembangan Diri</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Roadmap karier dan materi belajar gratis untukmu.</p>
            </header>

            {/* Roadmap Section */}
            <div className="grid gap-6">
                <div className="flex items-center gap-2 mb-2">
                    <Map className="text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-800">Career Roadmap</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {roadmap.map((phase, pIdx) => (
                        <div key={pIdx} className="card relative h-full flex flex-col">
                            <h3 className="text-lg font-bold mb-2 text-blue-700">{phase.title}</h3>
                            <p className="text-sm text-gray-500 mb-4 flex-1">{phase.desc}</p>

                            <ul className="space-y-3 mt-4">
                                {phase.items.map((item) => (
                                    <li
                                        key={item.id}
                                        className="flex items-start gap-2 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded transition-colors"
                                        onClick={() => toggleItem(pIdx, item.id)}
                                    >
                                        <div className={`mt-0.5 transition-all ${item.done ? 'text-green-500 scale-110' : 'text-gray-300'}`}>
                                            <CheckCircle size={18} fill={item.done ? "currentColor" : "none"} />
                                        </div>
                                        <span className={`${item.done ? 'text-gray-800 line-through opacity-70' : 'text-gray-700'}`}>
                                            {item.label}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Resources Section */}
            <div>
                <div className="flex items-center gap-2 mb-4 mt-4">
                    <BookOpen className="text-purple-600" />
                    <h2 className="text-xl font-bold text-gray-800">Materi Belajar (Langsung Akses)</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    {resources.map((res, idx) => (
                        <div key={idx} className="card flex flex-col gap-4">
                            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                                {res.icon}
                                <h3 className="font-bold text-lg">{res.category}</h3>
                            </div>
                            <ul className="space-y-3">
                                {res.items.map((item, i) => (
                                    <li key={i} className="group">
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex justify-between items-center p-3 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all"
                                        >
                                            <div className="flex items-center gap-3">
                                                {item.type === 'video' ? <PlayCircle size={18} className="text-red-500" /> : <FileText size={18} className="text-blue-500" />}
                                                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">{item.title}</span>
                                            </div>
                                            <ExternalLink size={14} className="text-gray-400 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Development;
