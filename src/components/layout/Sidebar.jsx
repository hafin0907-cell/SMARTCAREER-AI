import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, FileText, MessageSquare, Briefcase, TrendingUp } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <BrainCircuit size={20} />, label: 'Analisis Karier', path: '/analysis' },
        { icon: <FileText size={20} />, label: 'CV Builder', path: '/cv-builder' },
        { icon: <Briefcase size={20} />, label: 'Tes & Simulasi', path: '/tests' },
        { icon: <MessageSquare size={20} />, label: 'Wawancara', path: '/interview' },
        { icon: <Briefcase size={20} />, label: 'Info Loker', path: '/jobs' },
        { icon: <TrendingUp size={20} />, label: 'Pengembangan Diri', path: '/development' },
    ];

    return (
        <aside style={{
            width: '280px',
            background: 'rgba(255, 255, 255, 0.65)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRight: '1px solid rgba(255, 255, 255, 0.5)',
            color: 'var(--text-main)',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 50
        }}>
            <div style={{ padding: '2rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem', letterSpacing: '-0.03em', color: 'var(--primary)' }}>
                    <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white">
                        <BrainCircuit size={20} />
                    </div>
                    <span>SMART<span className="text-secondary">CAREER</span></span>
                </h2>
            </div>

            <nav style={{ flex: 1, padding: '1.5rem 1rem' }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                style={({ isActive }) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '0.875rem 1.25rem',
                                    borderRadius: '16px',
                                    color: isActive ? 'white' : '#64748b',
                                    background: isActive ? 'linear-gradient(135deg, var(--primary), #8b5cf6)' : 'transparent',
                                    boxShadow: isActive ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none',
                                    textDecoration: 'none',
                                    fontSize: '0.95rem',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    fontWeight: isActive ? 600 : 500,
                                })}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem', background: 'rgba(255,255,255,0.5)', borderRadius: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #ec4899, #f43f5e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', boxShadow: '0 4px 10px rgba(236, 72, 153, 0.3)' }}>
                        M
                    </div>
                    <div>
                        <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>Mahasiswa</p>
                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Teknik Informatika</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
