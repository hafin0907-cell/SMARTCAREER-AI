import React, { useState } from 'react';
import { Search, MapPin, Building, Briefcase, Filter } from 'lucide-react';

const Jobs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const jobs = [
        {
            id: 1,
            title: "Frontend Developer Intern",
            company: "TechInno Asia",
            location: "Jakarta (Hybrid)",
            type: "Magang",
            logo: "💻",
            posted: "2 hari lalu"
        },
        {
            id: 2,
            title: "Digital Marketing Staff",
            company: "Creativa Agency",
            location: "Bandung (On-site)",
            type: "Full-time",
            logo: "📢",
            posted: "5 jam lalu"
        },
        {
            id: 3,
            title: "Data Analyst Junior",
            company: "Fintech Maju",
            location: "Remote",
            type: "Full-time",
            logo: "📊",
            posted: "1 hari lalu"
        },
        {
            id: 4,
            title: "UI/UX Designer",
            company: "StartupKita",
            location: "Yogyakarta",
            type: "Contract",
            logo: "🎨",
            posted: "3 hari lalu"
        },
        {
            id: 5,
            title: "Social Media Specialist",
            company: "Brand Lokal",
            location: "Surabaya",
            type: "Part-time",
            logo: "📱",
            posted: "Baru saja"
        }
    ];

    const filteredJobs = jobs.filter(job =>
        (filterType === 'All' || job.type === filterType) &&
        (job.title.toLowerCase().includes(searchTerm.toLowerCase()) || job.company.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Info Lowongan Kerja</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Temukan peluang karier dan magang terbaru yang cocok untukmu.</p>
            </header>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari posisi atau nama perusahaan..."
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                    {['All', 'Full-time', 'Magang', 'Part-time', 'Remote'].map(type => (
                        <button
                            key={type}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterType === type
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                                }`}
                            onClick={() => setFilterType(type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Job List */}
            <div className="grid gap-4">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                        <div key={job.id} className="card hover:shadow-md transition-shadow cursor-pointer flex flex-col md:flex-row gap-4 items-start md:items-center">
                            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-2xl">
                                {job.logo}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-gray-800">{job.title}</h3>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mt-1">
                                    <span className="flex items-center gap-1"><Building size={14} /> {job.company}</span>
                                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2 min-w-[120px]">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.type === 'Magang' ? 'bg-purple-100 text-purple-700' :
                                        job.type === 'Full-time' ? 'bg-blue-100 text-blue-700' :
                                            'bg-green-100 text-green-700'
                                    }`}>
                                    {job.type}
                                </span>
                                <span className="text-xs text-gray-400">{job.posted}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 text-gray-400">
                        <Briefcase size={48} className="mx-auto mb-4 opacity-50" />
                        <p>Tidak ada lowongan yang ditemukan.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Jobs;
