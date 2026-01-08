import React, { useState, useEffect, useRef } from 'react';
import { Mic, User, Send, Bot, Play, Square } from 'lucide-react';

const InterviewSimulation = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ai', text: 'Halo! Saya AI HRD. Mari kita mulai simulasi wawancara kerja. Silakan perkenalkan diri Anda secara singkat.' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputText.trim()) return;

        // User message
        const userMsg = { id: Date.now(), sender: 'user', text: inputText };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');

        // Simulate AI thinking and response
        setTimeout(() => {
            const feedback = generateFeedback(userMsg.text, messages.length);
            setMessages(prev => [...prev, feedback]);
        }, 1500);
    };

    const generateFeedback = (userText, turn) => {
        // Simple mock logic for feedback based on turn/context
        // In a real app, this would call an LLM API

        const responses = [
            "Terima kasih. Latar belakang yang menarik.",
            "Bisa ceritakan apa kelebihan dan kekurangan terbesar Anda?",
            "Mengapa Anda tertarik melamar di posisi/bidang ini?",
            "Bagaimana Anda menghadapi tekanan dalam pekerjaan?",
            "Baik, simulasi selesai. Jawaban-jawaban Anda sudah cukup baik secara struktur, namun cobalah lebih percaya diri."
        ];

        let replyText = "";
        let isAdvice = false;

        // Very basic flow logic
        if (turn <= 2) replyText = responses[1];
        else if (turn <= 4) replyText = responses[2];
        else if (turn <= 6) replyText = responses[3];
        else replyText = responses[4];

        // Specific tips based on keywords (Mock AI)
        if (userText.length < 20) {
            replyText = "Jawaban Anda terlalu singkat. HRD biasanya ingin mendengar elaborasi lebih detail. " + replyText;
            isAdvice = true;
        }

        return {
            id: Date.now() + 1,
            sender: 'ai',
            text: replyText,
            isAdvice: isAdvice
        };
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] gap-4">
            <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>Simulasi Interview AI</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Berlatih menjawab pertanyaan HRD secara interaktif.</p>
                </div>
                <div className="bg-pink-50 text-pink-600 px-4 py-2 rounded-lg font-bold flex items-center gap-2">
                    <Bot size={20} /> AI HRD
                </div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div style={{
                            maxWidth: '70%',
                            padding: '1rem',
                            borderRadius: '1rem',
                            borderBottomLeftRadius: msg.sender === 'ai' ? '0' : '1rem',
                            borderBottomRightRadius: msg.sender === 'user' ? '0' : '1rem',
                            backgroundColor: msg.sender === 'user' ? 'var(--primary)' : '#F3F4F6',
                            color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <div className="flex items-center gap-2 mb-1 opacity-70 text-xs font-bold uppercase">
                                {msg.sender === 'ai' ? <Bot size={14} /> : <User size={14} />}
                                {msg.sender === 'ai' ? 'Interviewer' : 'Anda'}
                            </div>
                            <p style={{ lineHeight: 1.5 }}>{msg.text}</p>
                            {msg.isAdvice && (
                                <div className="mt-2 text-xs bg-yellow-100 text-yellow-800 p-2 rounded border border-yellow-200">
                                    💡 <strong>Tips AI:</strong> Jawaban yang lebih panjang menunjukkan antusiasme.
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-2">
                <button
                    className={`btn ${isRecording ? 'btn-danger' : 'btn-secondary'}`}
                    onClick={() => setIsRecording(!isRecording)}
                    title="Fitur Voice-to-Text (Simulasi)"
                    style={{ aspectRatio: '1/1', padding: '0.75rem', borderRadius: '50%' }}
                >
                    {isRecording ? <Square size={20} color="red" /> : <Mic size={20} />}
                </button>
                <input
                    type="text"
                    className="flex-1"
                    placeholder={isRecording ? "Mendengarkan..." : "Ketik jawaban Anda di sini..."}
                    style={{
                        border: '1px solid #E5E7EB',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.75rem 1rem',
                        outline: 'none'
                    }}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <button
                    className="btn btn-primary"
                    onClick={handleSend}
                    style={{ aspectRatio: '1/1', padding: '0.75rem', borderRadius: '50%' }}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};

export default InterviewSimulation;
