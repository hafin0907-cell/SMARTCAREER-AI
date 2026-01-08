import React, { useState } from 'react';
import { FileText, Check, ArrowRight, ArrowLeft, Download, Plus, Trash2 } from 'lucide-react';

const CVBuilder = () => {
    const [activeStep, setActiveStep] = useState(1);
    const [cvData, setCvData] = useState({
        personal: { fullName: '', title: '', summary: '', email: '', phone: '' },
        education: [],
        experience: [],
        skills: []
    });

    // Helper to update specific fields
    const updatePersonal = (field, value) => {
        setCvData(prev => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
    };

    const addEducation = () => {
        setCvData(prev => ({ ...prev, education: [...prev.education, { id: Date.now(), school: '', degree: '', year: '' }] }));
    };

    const updateEducation = (id, field, value) => {
        setCvData(prev => ({
            ...prev,
            education: prev.education.map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
    };

    const addExperience = () => {
        setCvData(prev => ({ ...prev, experience: [...prev.experience, { id: Date.now(), company: '', role: '', desc: '' }] }));
    };

    const updateExperience = (id, field, value) => {
        setCvData(prev => ({
            ...prev,
            experience: prev.experience.map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
    };

    const steps = [
        { id: 1, label: 'Pribadi' },
        { id: 2, label: 'Pendidikan' },
        { id: 3, label: 'Pengalaman' },
        { id: 4, label: 'Review' }
    ];

    return (
        <div className="flex flex-col gap-4">
            <header className="flex justify-between items-center">
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>CV Builder AI</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Buat CV profesional yang ramah ATS.</p>
                </div>
            </header>

            {/* Steps Indicator */}
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem' }}>
                {steps.map((step, index) => (
                    <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: activeStep === step.id ? 1 : 0.5 }}>
                        <div style={{
                            width: '28px', height: '28px', borderRadius: '50%',
                            backgroundColor: activeStep >= step.id ? 'var(--primary)' : '#E5E7EB',
                            color: activeStep >= step.id ? 'white' : 'var(--text-secondary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem'
                        }}>
                            {activeStep > step.id ? <Check size={14} /> : step.id}
                        </div>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: activeStep === step.id ? 'var(--primary)' : 'var(--text-secondary)' }}>
                            {step.label}
                        </span>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Form Area */}
                <div className="card">

                    {activeStep === 1 && (
                        <div className="flex flex-col gap-4">
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Informasi Pribadi</h3>
                            <div className="flex flex-col gap-2">
                                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Nama Lengkap</label>
                                <input type="text" value={cvData.personal.fullName} onChange={e => updatePersonal('fullName', e.target.value)}
                                    placeholder="Nama Lengkap" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #D1D5DB' }} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Gelar / Posisi</label>
                                <input type="text" value={cvData.personal.title} onChange={e => updatePersonal('title', e.target.value)}
                                    placeholder="Contoh: Fresh Graduate Teknik Informatika" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #D1D5DB' }} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Ringkasan Diri</label>
                                <textarea rows="4" value={cvData.personal.summary} onChange={e => updatePersonal('summary', e.target.value)}
                                    placeholder="Deskripsikan dirimu secara profesional..." style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #D1D5DB', fontFamily: 'inherit' }}></textarea>
                            </div>
                        </div>
                    )}

                    {activeStep === 2 && (
                        <div className="flex flex-col gap-4">
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Riwayat Pendidikan</h3>
                            {cvData.education.map((edu, idx) => (
                                <div key={edu.id} style={{ padding: '1rem', border: '1px solid #E5E7EB', borderRadius: 'var(--radius-md)' }}>
                                    <div className="flex flex-col gap-2 mb-2">
                                        <input type="text" placeholder="Nama Kampus / Sekolah" value={edu.school} onChange={e => updateEducation(edu.id, 'school', e.target.value)}
                                            style={{ padding: '0.5rem', border: '1px solid #D1D5DB', borderRadius: 'var(--radius-sm)' }} />
                                        <div className="flex gap-2">
                                            <input type="text" placeholder="Jurusan / Gelar" value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)}
                                                style={{ flex: 1, padding: '0.5rem', border: '1px solid #D1D5DB', borderRadius: 'var(--radius-sm)' }} />
                                            <input type="text" placeholder="Tahun" value={edu.year} onChange={e => updateEducation(edu.id, 'year', e.target.value)}
                                                style={{ width: '80px', padding: '0.5rem', border: '1px solid #D1D5DB', borderRadius: 'var(--radius-sm)' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button onClick={addEducation} className="btn btn-secondary" style={{ alignSelf: 'start', fontSize: '0.875rem' }}>
                                <Plus size={16} /> Tambah Pendidikan
                            </button>
                        </div>
                    )}

                    {activeStep === 3 && (
                        <div className="flex flex-col gap-4">
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Pengalaman Organisasi / Kerja</h3>
                            {cvData.experience.map((exp, idx) => (
                                <div key={exp.id} style={{ padding: '1rem', border: '1px solid #E5E7EB', borderRadius: 'var(--radius-md)' }}>
                                    <div className="flex flex-col gap-2 mb-2">
                                        <input type="text" placeholder="Nama Organisasi / Perusahaan" value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)}
                                            style={{ padding: '0.5rem', border: '1px solid #D1D5DB', borderRadius: 'var(--radius-sm)' }} />
                                        <input type="text" placeholder="Posisi / Jabatan" value={exp.role} onChange={e => updateExperience(exp.id, 'role', e.target.value)}
                                            style={{ padding: '0.5rem', border: '1px solid #D1D5DB', borderRadius: 'var(--radius-sm)' }} />
                                        <textarea placeholder="Deskripsi tugas..." value={exp.desc} onChange={e => updateExperience(exp.id, 'desc', e.target.value)}
                                            style={{ padding: '0.5rem', border: '1px solid #D1D5DB', borderRadius: 'var(--radius-sm)', fontFamily: 'inherit' }} />
                                    </div>
                                </div>
                            ))}
                            <button onClick={addExperience} className="btn btn-secondary" style={{ alignSelf: 'start', fontSize: '0.875rem' }}>
                                <Plus size={16} /> Tambah Pengalaman
                            </button>
                        </div>
                    )}

                    {activeStep === 4 && (
                        <div className="flex flex-col gap-4 items-center justify-center text-center" style={{ minHeight: '300px' }}>
                            <div style={{ width: '64px', height: '64px', backgroundColor: '#DEF7EC', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Check size={32} color="var(--accent)" />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>CV Siap!</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Silakan review tampilan di sebelah kanan.</p>
                            <button className="btn btn-primary" onClick={() => window.print()}>
                                <Download size={18} /> Download / Print PDF
                            </button>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E5E7EB', paddingTop: '1rem' }}>
                        {activeStep > 1 ? (
                            <button className="btn" style={{ border: '1px solid #D1D5DB' }} onClick={() => setActiveStep(prev => prev - 1)}>
                                <ArrowLeft size={16} /> Kembali
                            </button>
                        ) : <div></div>}

                        {activeStep < 4 ? (
                            <button className="btn btn-primary" onClick={() => setActiveStep(prev => prev + 1)}>
                                Selanjutnya <ArrowRight size={16} />
                            </button>
                        ) : <div></div>}
                    </div>
                </div>

                {/* Live Preview Paper */}
                <div className="card" style={{ backgroundColor: 'white', minHeight: '600px', padding: '0' }}>
                    <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '2rem' }}>
                        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>{cvData.personal.fullName || 'Nama Anda'}</h1>
                        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>{cvData.personal.title || 'Posisi / Gelar Anda'}</p>
                    </div>
                    <div style={{ padding: '2rem' }}>
                        {/* Summary */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '0.5rem' }}>Ringkasan</h4>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{cvData.personal.summary || 'Ringkasan profesional Anda akan muncul di sini...'}</p>
                        </div>

                        {/* Education */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '0.5rem', borderBottom: '1px solid #E5E7EB', paddingBottom: '0.25rem' }}>Pendidikan</h4>
                            {cvData.education.length === 0 && <p style={{ fontSize: '0.875rem', color: '#9CA3AF', fontStyle: 'italic' }}>Belum ada data pendidikan.</p>}
                            {cvData.education.map(edu => (
                                <div key={edu.id} style={{ marginBottom: '0.75rem' }}>
                                    <div className="flex justify-between">
                                        <span style={{ fontWeight: 600 }}>{edu.school}</span>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{edu.year}</span>
                                    </div>
                                    <p style={{ fontSize: '0.875rem' }}>{edu.degree}</p>
                                </div>
                            ))}
                        </div>

                        {/* Experience */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '0.5rem', borderBottom: '1px solid #E5E7EB', paddingBottom: '0.25rem' }}>Pengalaman</h4>
                            {cvData.experience.length === 0 && <p style={{ fontSize: '0.875rem', color: '#9CA3AF', fontStyle: 'italic' }}>Belum ada data pengalaman.</p>}
                            {cvData.experience.map(exp => (
                                <div key={exp.id} style={{ marginBottom: '1rem' }}>
                                    <h5 style={{ fontWeight: 600 }}>{exp.role} <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>at {exp.company}</span></h5>
                                    <p style={{ fontSize: '0.875rem', lineHeight: 1.5, marginTop: '0.25rem' }}>{exp.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CVBuilder;
