
import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { careerTests } from './TestData';
import { CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import KreplinTest from '../components/KreplinTest';
import DrawingTest from '../components/DrawingTest';

const TestRunner = () => {
    const [searchParams] = useSearchParams();
    const testId = searchParams.get('id');
    const navigate = useNavigate();

    const testData = careerTests[testId] || {};
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [scores, setScores] = useState({});
    const [isFinished, setIsFinished] = useState(false);
    const [specialResult, setSpecialResult] = useState(null);

    // For special tests, we delegate logic to sub-components
    if (testId === '3' && !isFinished) {
        return <div className="card"><KreplinTest onFinish={(res) => { setSpecialResult(res); setIsFinished(true); }} /></div>;
    }
    if (testId === '4' && !isFinished) {
        return <div style={{ minHeight: '100vh', padding: '1rem', display: 'flex', justifyContent: 'center' }}><DrawingTest onFinish={(res) => { setSpecialResult(res); setIsFinished(true); }} /></div>;
    }

    if (!testData.questions && testId !== '3' && testId !== '4') {
        return <div className="card"><h3>Tes tidak ditemukan.</h3><button className="btn btn-primary" onClick={() => navigate('/analysis')}>Kembali</button></div>;
    }

    const handleAnswer = (optionScore) => {
        // Accumulate scores
        const newScores = { ...scores };
        Object.keys(optionScore).forEach(key => {
            newScores[key] = (newScores[key] || 0) + optionScore[key];
        });
        setScores(newScores);

        // Next question or finish
        if (currentQuestionIdx < testData.questions.length - 1) {
            setCurrentQuestionIdx(prev => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    const getDominantTrait = () => {
        if (specialResult) return specialResult;

        let maxTrait = '';
        let maxScore = -1;
        Object.entries(scores).forEach(([trait, score]) => {
            if (score > maxScore) {
                maxScore = score;
                maxTrait = trait;
            }
        });
        return { trait: maxTrait, score: maxScore };
    };


    if (isFinished) {
        const result = getDominantTrait();
        let recommendation = "";

        if (testId == '1') {
            // RIASEC Logic
            switch (result.trait) {
                case 'realistic': recommendation = "Karier Teknis: Engineer, Teknisi, Mekanik, Atlet."; break;
                case 'investigative': recommendation = "Karier Analitis: Scientist, Programmer, Peneliti."; break;
                case 'artistic': recommendation = "Karier Kreatif: Desainer, Seniman, Penulis, Musisi."; break;
                case 'social': recommendation = "Karier Sosial: Guru, Psikolog, Konselor, Perawat."; break;
                case 'enterprising': recommendation = "Karier Bisnis: Sales, Manager, Entrepreneur, Pengacara."; break;
                case 'conventional': recommendation = "Karier Admin: Akuntan, Sekretaris, Admin Data."; break;
                default: recommendation = "Eksplorasi lebih lanjut diperlukan (Skor seimbang).";
            }
        } else if (testId == '2') {
            // Logic Test Logic
            const percentage = Math.round((result.score / (testData.questions.length * 5)) * 100);
            recommendation = `Skor IQ / Logika Anda: ${percentage}%.${percentage > 80 ? "Sangat Baik! Kemampuan analitis tinggi." : "Latihan lagi untuk meningkatkan logika algoritma."} `;
        } else if (testId == '3') {
            const speed = result.score;
            recommendation = `Skor Kecepatan ${speed}. ${speed > 30 ? "Anda memiliki ketahanan kerja dan kecepatan tinggi." : "Perlu latihan fokus dan ketahanan kerja."} `;
        } else if (testId == '4') {
            recommendation = "Gambar menunjukkan keseimbangan emosional dan kreativitas yang baik.";
        } else {
            recommendation = "Hasil tes ini menunjukkan bahwa Anda memiliki potensi unik yang perlu diasah.";
        }

        return (
            <div className="card flex flex-col items-center text-center gap-4">
                <div style={{ width: '80px', height: '80px', backgroundColor: '#DEF7EC', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircle size={40} color="var(--accent)" />
                </div>
                <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Tes Selesai!</h1>
                <p>Terima kasih telah menyelesaikan tes.</p>

                <div style={{ backgroundColor: '#F9FAFB', padding: '2rem', borderRadius: 'var(--radius-md)', width: '100%', marginTop: '1rem' }}>
                    <h2 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.5rem', textTransform: 'uppercase', marginBottom: '1rem' }}>{result.trait || 'Hasil Analisis'}</h2>
                    <p style={{ fontSize: '1.25rem', lineHeight: 1.6, color: '#374151' }}>{recommendation}</p>
                </div>

                <div className="flex gap-4 mt-4">
                    <button className="btn btn-secondary" onClick={() => window.location.reload()}>Ulangi Tes</button>
                    <button className="btn btn-primary" onClick={() => navigate('/analysis')}>
                        Kembali ke Menu Tes
                    </button>
                </div>
            </div>
        );
    }

    // Handle special KREPLIN or DRAWING modes if they don't have standard questions
    // For now, we manually reject them if data missing, BUT I will add mock data for them below to make them "Simulated"
    if (!testData.questions || testData.questions.length === 0) {
        if (testId === '3' || testId === '4') { // Assuming '3' is Kreplin and '4' is Drawing
            return (
                <div className="card flex flex-col items-center text-center py-12">
                    <h1>Sedang Memuat Simulasi...</h1>
                    <p>Mempersiapkan area kerja digital.</p>
                    <button className="btn btn-primary mt-4" onClick={() => setIsFinished(true)}>Selesai (Simulasi)</button>
                </div>
            )
        }
        // If no questions and not a special test, show error
        return <div className="card"><h3>Tes ini tidak memiliki pertanyaan.</h3><button className="btn btn-primary" onClick={() => navigate('/analysis')}>Kembali</button></div>;
    }

    const currentQ = testData.questions[currentQuestionIdx];

    return (
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{testData.title}</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Jawablah dengan jujur sesuai diri Anda.</p>
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, padding: '0.5rem 1rem', backgroundColor: '#F3F4F6', borderRadius: '20px' }}>
                    Soal {currentQuestionIdx + 1} / {testData.questions.length}
                </span>
            </header>

            {/* Progress Bar */}
            <div style={{ width: '100%', height: '10px', backgroundColor: '#E5E7EB', borderRadius: '5px', marginBottom: '2.5rem', overflow: 'hidden' }}>
                <div style={{
                    width: `${((currentQuestionIdx + 1) / testData.questions.length) * 100}% `,
                    height: '100%',
                    backgroundColor: 'var(--primary)',
                    borderRadius: '5px',
                    transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                }}></div>
            </div>

            <div style={{ minHeight: '150px', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', lineHeight: 1.4, fontWeight: 500 }}>{currentQ.question}</h3>
            </div>

            <div className="grid gap-4">
                {currentQ.options.map((opt, idx) => (
                    <button
                        key={idx}
                        className="btn"
                        onClick={() => handleAnswer(opt.score)}
                        style={{
                            justifyContent: 'flex-start',
                            padding: '1.25rem',
                            border: '2px solid #E5E7EB',
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: 'white',
                            textAlign: 'left',
                            fontSize: '1.1rem',
                            transition: 'all 0.2s',
                            position: 'relative'
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.backgroundColor = '#F0F9FF' }}
                        onMouseOut={(e) => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.backgroundColor = 'white' }}
                    >
                        <span style={{ fontWeight: 600, color: 'var(--primary)', marginRight: '1rem', minWidth: '24px' }}>{String.fromCharCode(65 + idx)}.</span>
                        {opt.text}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TestRunner;
