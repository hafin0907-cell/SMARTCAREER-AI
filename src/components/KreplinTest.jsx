import React, { useState, useEffect, useRef } from 'react';
import { Timer, CheckCircle, XCircle } from 'lucide-react';

const KreplinTest = ({ onFinish }) => {
    const [gameState, setGameState] = useState('start');
    const [score, setScore] = useState(0);
    const [mistakes, setMistakes] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [currentQuestion, setCurrentQuestion] = useState({ a: 0, b: 0, op: '+', answer: 0 });
    const [feedback, setFeedback] = useState(null); // 'correct' or 'wrong'
    const inputRef = useRef(null);

    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0 && gameState === 'playing') {
            setGameState('finished');
            onFinish({ trait: 'pauli', score: score });
        }
    }, [gameState, timeLeft, score, onFinish]);

    useEffect(() => {
        if (gameState === 'playing') {
            generateQuestion();
            // Keep focus strictly on input
            const interval = setInterval(() => {
                if (inputRef.current) inputRef.current.focus();
            }, 100);
            return () => clearInterval(interval);
        }
    }, [gameState]);

    const generateQuestion = () => {
        const isAddition = Math.random() > 0.5;
        // Permintaan user: Angka sampai puluhan (misal 1-50)
        let a = Math.floor(Math.random() * 50) + 1;
        let b = Math.floor(Math.random() * 50) + 1;

        let correctDigit = 0;
        let op = '+';

        if (isAddition) {
            // (a + b) -> ambil digit terakhir
            correctDigit = (a + b) % 10;
            op = '+';
        } else {
            // Subtraction logic
            // Pastikan a >= b supaya tidak negatif (opsional, tapi lebih mudah bagi user)
            if (a < b) [a, b] = [b, a];

            // (a - b) -> ambil digit terakhir
            correctDigit = (a - b) % 10;
            op = '-';
        }

        setCurrentQuestion({ a, b, op, answer: correctDigit });
        setFeedback(null);
    };

    const handleInput = (e) => {
        const val = e.target.value;
        if (!val || !/^\d$/.test(val)) return; // Only allow 1 digit

        const inputNum = parseInt(val);

        // Immediate validation
        if (inputNum === currentQuestion.answer) {
            setScore(prev => prev + 1);
            setFeedback('correct');
        } else {
            setMistakes(prev => prev + 1);
            setFeedback('wrong');
        }

        // Slight delay to visual feedback
        setTimeout(() => {
            generateQuestion();
        }, 100);

        e.target.value = ''; // Clear input immediately
    };

    return (
        <div className="flex flex-col items-center justify-center p-4 w-full">
            {gameState === 'start' && (
                <div className="card text-center max-w-md w-full">
                    <div style={{ backgroundColor: '#E0F2FE', padding: '1rem', borderRadius: '50%', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                        <Timer size={40} color="var(--secondary)" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Tes Kecepatan Berhitung</h2>
                    <p style={{ marginBottom: '1.5rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                        Jawab soal matematika (bisa angka puluhan) secepat mungkin.<br />
                        Ketik <strong>hanya digit terakhir</strong> dari hasil.<br />
                        Contoh: 12 + 15 = 27 (Jawab <strong>7</strong>). | 45 - 12 = 33 (Jawab <strong>3</strong>).
                    </p>
                    <button className="btn btn-primary w-full" onClick={() => setGameState('playing')}>Mulai Tes (60s)</button>
                </div>
            )}

            {gameState === 'playing' && (
                <div className="flex flex-col items-center w-full max-w-md">

                    {/* Score Board */}
                    <div className="flex justify-between w-full mb-8 px-4 py-3 bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-gray-400 uppercase">Waktu</span>
                            <span className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-gray-700'}`}>{timeLeft}s</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-gray-400 uppercase">Benar</span>
                            <span className="text-2xl font-bold text-green-600">{score}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-gray-400 uppercase">Salah</span>
                            <span className="text-2xl font-bold text-red-500">{mistakes}</span>
                        </div>
                    </div>

                    {/* Question Card */}
                    <div className="card w-full mb-6 flex flex-col items-center justify-center transition-colors duration-100"
                        style={{
                            minHeight: '200px',
                            border: feedback === 'correct' ? '2px solid #10B981' : feedback === 'wrong' ? '2px solid #EF4444' : '2px solid #E5E7EB',
                            backgroundColor: feedback === 'correct' ? '#ECFDF5' : feedback === 'wrong' ? '#FEF2F2' : 'white',
                        }}>

                        <div style={{ fontSize: '4rem', fontWeight: 800, color: '#1F2937', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span>{currentQuestion.a}</span>
                            <span style={{ color: 'var(--primary)' }}>{currentQuestion.op}</span>
                            <span>{currentQuestion.b}</span>
                            <span style={{ color: '#9CA3AF' }}>=</span>
                            <div style={{
                                width: '60px', height: '60px',
                                borderBottom: '4px solid #374151',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--primary)'
                            }}>?</div>
                        </div>
                        <p style={{ marginTop: '1rem', color: '#6B7280', fontSize: '0.9rem' }}>
                            {currentQuestion.op === '+' && (currentQuestion.a + currentQuestion.b) >= 10
                                ? "Ambil digit terakhir!"
                                : "Hitung hasilnya"}
                        </p>
                    </div>

                    {/* Input (Hidden but focused) */}
                    <input
                        ref={inputRef}
                        type="number"
                        pattern="\d*"
                        inputMode="numeric"
                        onChange={handleInput}
                        autoFocus
                        style={{
                            opacity: 0,
                            position: 'absolute',
                            top: '-1000px'
                        }}
                    />

                    <p className="text-sm text-gray-400 animate-pulse">Ketik angka di keyboard Anda...</p>

                    {/* On-screen Numpad for Mobile/Tablet convenience */}
                    <div className="grid grid-cols-5 gap-2 mt-4 w-full">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(num => (
                            <button key={num} className="btn" style={{
                                height: '50px', fontSize: '1.25rem', fontWeight: 'bold',
                                backgroundColor: 'white', border: '1px solid #D1D5DB'
                            }}
                                onClick={() => handleInput({ target: { value: num.toString() } })}
                            >
                                {num}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {gameState === 'finished' && (
                <div className="text-center card">
                    <h3 className="text-xl font-bold mb-2">Waktu Habis!</h3>
                    <p>Skor Akhir: {score} Benar, {mistakes} Salah</p>
                </div>
            )}
        </div>
    );
};

export default KreplinTest;
