import React from 'react';
import { PenTool, Image, Calculator, Mic, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Tests = () => {
    const navigate = useNavigate();

    // Test categories: Psikotes and Simulations
    const simulations = [
        {
            id: 2,
            title: 'Psikotes Logika',
            desc: 'Uji kemampuan berlogika dan pemecahan masalah (IQ Test).',
            icon: <Calculator size={32} color="var(--accent)" />,
            color: '#DEF7EC',
            action: '/test-runner?id=2',
            btnText: 'Mulai Tes'
        },
        {
            id: 3,
            title: 'Tes Pauli / Kreplin',
            desc: 'Simulasi tes koran untuk mengukur kecepatan & ketahanan kerja.',
            icon: <PenTool size={32} color="var(--secondary)" />,
            color: '#E0F2FE',
            action: '/test-runner?id=3',
            btnText: 'Mulai Simulasi'
        },
        {
            id: 4,
            title: 'Tes Gambar (Baum)',
            desc: 'Simulasi menggambar pohon untuk analisis kepribadian.',
            icon: <Image size={32} color="#F59E0B" />,
            color: '#FEF3C7',
            action: '/test-runner?id=4',
            btnText: 'Mulai Drawing'
        },
        {
            id: 'interview',
            title: 'Simulasi Interview',
            desc: 'Latihan wawancara kerja interaktif dengan AI HRD.',
            icon: <Mic size={32} color="#EC4899" />,
            color: '#FCE7F3',
            action: '/interview',
            btnText: 'Mulai Chat'
        }
    ];

    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Tes & Simulasi Kerja</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Kumpulan alat simulasi untuk mempersiapkan diri menghadapi rekrutmen.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {simulations.map((sim, idx) => (
                    <div key={idx} className="card flex flex-col justify-between" style={{ minHeight: '200px' }}>
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <div style={{
                                    width: '60px', height: '60px',
                                    borderRadius: '12px',
                                    backgroundColor: sim.color,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {sim.icon}
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{sim.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>{sim.desc}</p>
                        </div>

                        <button
                            className="btn btn-primary w-full"
                            onClick={() => navigate(sim.action)}
                        >
                            {sim.btnText} <ArrowRight size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tests;
