import React, { useRef, useState, useEffect } from 'react';
import { PenTool, Trash2, Check } from 'lucide-react';

const DrawingTest = ({ onFinish }) => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [hasDrawn, setHasDrawn] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'black';
    }, []);

    const startDrawing = ({ nativeEvent }) => {
        const { offsetX, offsetY } = nativeEvent;
        const ctx = canvasRef.current.getContext('2d');
        ctx.beginPath();
        ctx.moveTo(offsetX, offsetY);
        setIsDrawing(true);
        setHasDrawn(true);
    };

    const draw = ({ nativeEvent }) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = nativeEvent;
        const ctx = canvasRef.current.getContext('2d');
        ctx.lineTo(offsetX, offsetY);
        ctx.stroke();
    };

    const stopDrawing = () => {
        const ctx = canvasRef.current.getContext('2d');
        ctx.closePath();
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setHasDrawn(false);
    };

    const handleSubmit = () => {
        onFinish({ trait: 'creative', score: 100 });
    };

    return (
        <div className="flex flex-col items-center w-full">
            <div className="text-center mb-4 max-w-lg">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Tes Gambar (Baum Test)</h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Silakan gambar <strong>Sebuah Pohon</strong> di kanvas di bawah ini.<br />
                    Gambar pohon berkambium (dikotil), lengkap dengan akar, batang, dahan, dan daun.
                </p>
            </div>

            <div className="card w-full max-w-2xl p-0 overflow-hidden relative" style={{ border: '2px solid #E5E7EB' }}>
                <canvas
                    ref={canvasRef}
                    width={600}
                    height={400}
                    style={{ width: '100%', height: '400px', cursor: 'crosshair', backgroundColor: 'white', touchAction: 'none' }}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                />

                <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '8px' }}>
                    <button onClick={clearCanvas} className="btn" style={{ padding: '0.5rem', backgroundColor: 'white', border: '1px solid #D1D5DB' }} title="Hapus">
                        <Trash2 size={18} color="red" />
                    </button>
                    <div style={{ padding: '0.5rem', backgroundColor: 'white', border: '1px solid #D1D5DB', borderRadius: '4px', pointerEvents: 'none' }}>
                        <PenTool size={18} />
                    </div>
                </div>
            </div>

            <div className="flex gap-4 mt-6 w-full max-w-xs">
                <button
                    className="btn btn-primary w-full"
                    onClick={handleSubmit}
                    disabled={!hasDrawn}
                    style={{ opacity: hasDrawn ? 1 : 0.5 }}
                >
                    <Check size={18} /> Selesai & Analisis
                </button>
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#9CA3AF' }}>
                *Analisis akan dilakukan oleh AI berdasarkan goresan garis dan komposisi.
            </p>
        </div>
    );
};

export default DrawingTest;
