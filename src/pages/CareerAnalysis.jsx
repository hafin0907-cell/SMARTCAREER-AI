import React from 'react';
import { BrainCircuit, PenTool, Image, Calculator, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CareerAnalysis = () => {
    const navigate = useNavigate();
    const tests = [
        {
            id: 1,
            title: 'Tes Minat & Bakat (RIASEC)',
            desc: 'Kenali kepribadian dan potensi karier yang paling cocok untukmu.',
            icon: <BrainCircuit size={32} color="var(--primary)" />,
            color: '#EFF6FF',
            duration: '15 Menit'
        }
    ];

    return (
        <div className="flex flex-col gap-4">
            <header style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Analisis Karier</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Pilih tes di bawah ini untuk memulai pemetaan kariermu.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {tests.map((test) => (
                    <div key={test.id} className="card" onClick={() => navigate(`/test-runner?id=${test.id}`)} style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                        <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-lg)', backgroundColor: test.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {test.icon}
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', backgroundColor: '#F3F4F6', padding: '4px 8px', borderRadius: '4px' }}>
                                {test.duration}
                            </span>
                        </div>

                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{test.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{test.desc}</p>

                        <button className="btn btn-secondary" style={{ width: '100%' }}>
                            Mulai Tes <ArrowRight size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CareerAnalysis;
