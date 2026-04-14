import React, { useState } from 'react';
import { Send, Clock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QA = ({ userRole }) => {
    const [selectedTeacher, setSelectedTeacher] = useState('');
    const [question, setQuestion] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, to: 'Mr. Smith', from: 'Student A', text: 'Will Chapter 5 be on the test?', time: '2h ago' },
        { id: 2, to: 'Mrs. Johnson', from: 'Student B', text: 'I need clarification on Q3', time: '5h ago' }
    ]);

    const teachers = ['Mr. Smith (Math)', 'Mrs. Johnson (Physics)', 'Dr. Brown (English)', 'Ms. Davis (History)'];

    const handleSend = () => {
        if (!selectedTeacher || !question) return;

        const newMessage = {
            id: Date.now(),
            to: selectedTeacher,
            from: 'Me',
            text: question,
            time: 'Just now'
        };

        setMessages([newMessage, ...messages]);
        setQuestion('');
    };

    const handleReply = (id) => {
        // Simulate reply
        const newMessages = messages.filter(m => m.id !== id);
        setMessages(newMessages);
        alert("Reply sent! Question removed from queue.");
    };

    if (userRole === 'Teacher') {
        return (
            <div style={{ padding: '20px', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '3rem', letterSpacing: '-2px' }}>Incoming Questions</h1>
                    <div style={{
                        padding: '10px 20px',
                        background: 'var(--card-bg)',
                        borderRadius: '999px',
                        color: 'var(--grey-medium)',
                        fontWeight: '600'
                    }}>
                        Auto-delete in 24h
                    </div>
                </div>

                {messages.length === 0 ? (
                    <div style={{
                        height: '60vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        color: 'var(--grey-medium)',
                        fontWeight: 'bold'
                    }}>
                        No questions
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '20px'
                    }}>
                        <AnimatePresence>
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="glass-panel"
                                    style={{
                                        padding: '25px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        minHeight: '200px',
                                        position: 'relative',
                                        borderTop: '6px solid var(--primary-orange)'
                                    }}
                                >
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                            <span style={{ fontWeight: 'bold', color: 'var(--grey-dark)' }}>From: {msg.from || 'Student'}</span>
                                            <span style={{ fontSize: '0.9rem', color: 'var(--grey-medium)' }}>{msg.time}</span>
                                        </div>
                                        <p style={{ fontSize: '1.2rem', fontWeight: '500', lineHeight: '1.4', marginBottom: '20px' }}>
                                            {msg.text}
                                        </p>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleReply(msg.id)}
                                        style={{
                                            width: '100%',
                                            padding: '12px',
                                            borderRadius: '15px',
                                            border: 'none',
                                            background: 'var(--bg-color)',
                                            color: 'var(--primary-orange)',
                                            fontWeight: '800',
                                            cursor: 'pointer',
                                            fontSize: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '10px'
                                        }}
                                    >
                                        <Send size={18} />
                                        Reply
                                    </motion.button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', display: 'flex', gap: '40px', height: 'calc(100vh - 80px)' }}>

            {/* Left: Ask Question Form */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h1 style={{ fontSize: '3rem', letterSpacing: '-2px', marginBottom: '10px' }}>Ask a Question</h1>
                <p style={{ color: 'var(--grey-medium)', marginBottom: '30px', fontWeight: '500', fontSize: '1.2rem' }}>
                    <Trash2 size={20} style={{ verticalAlign: 'middle', marginRight: '8px', color: 'var(--primary-orange)' }} />
                    Questions are auto-deleted after 24 hours.
                </p>

                <div className="glass-panel" style={{ padding: '40px', maxWidth: '700px', flex: 1, display: 'flex', flexDirection: 'column' }}>

                    <div style={{ marginBottom: '30px' }}>
                        <label style={{ display: 'block', marginBottom: '15px', fontWeight: '800', fontSize: '1.4rem' }}>To:</label>
                        <select
                            value={selectedTeacher}
                            onChange={(e) => setSelectedTeacher(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '20px',
                                borderRadius: '20px',
                                border: '3px solid var(--grey-border)',
                                background: 'white',
                                color: 'var(--text-primary)',
                                fontSize: '1.2rem',
                                fontWeight: '600'
                            }}
                        >
                            <option value="">Select a Teacher...</option>
                            {teachers.map((t, i) => <option key={i} value={t}>{t}</option>)}
                        </select>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <label style={{ display: 'block', marginBottom: '15px', fontWeight: '800', fontSize: '1.4rem' }}>Your Question:</label>
                        <textarea
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Type your question here..."
                            style={{
                                width: '100%',
                                flex: 1,
                                padding: '25px',
                                borderRadius: '30px',
                                border: '3px solid var(--grey-border)',
                                background: 'var(--bg-color)', // slightly grey bg for input
                                color: 'var(--text-primary)',
                                resize: 'none',
                                marginBottom: '30px',
                                fontSize: '1.2rem',
                                fontFamily: 'inherit',
                                lineHeight: '1.6'
                            }}
                        />

                        <motion.button
                            onClick={handleSend}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '15px',
                                padding: '20px',
                                borderRadius: '999px',
                                border: 'none',
                                background: 'var(--primary-orange)',
                                color: 'white',
                                fontSize: '1.4rem',
                                fontWeight: '800',
                                cursor: 'pointer',
                                boxShadow: '0 10px 20px rgba(255, 127, 17, 0.3)'
                            }}
                        >
                            <Send size={28} strokeWidth={3} />
                            Send Question
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Right: Recent Questions */}
            <div style={{ flex: 1, maxWidth: '500px', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ marginBottom: '30px', fontSize: '2rem' }}>Recent Questions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto' }}>
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                layout
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                style={{
                                    background: 'var(--card-bg)',
                                    padding: '25px',
                                    borderRadius: '25px',
                                    boxShadow: 'var(--shadow-sm)',
                                    position: 'relative',
                                    borderLeft: '8px solid var(--secondary-green)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                    <span style={{ fontWeight: '800', color: 'var(--secondary-green)', fontSize: '1.1rem' }}>{msg.to}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.9rem', color: 'var(--grey-medium)', fontWeight: '600' }}>
                                        <Clock size={16} style={{ marginRight: '6px' }} />
                                        {msg.time}
                                    </div>
                                </div>
                                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: '500', lineHeight: '1.4' }}>{msg.text}</p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {messages.length === 0 && (
                        <div style={{
                            padding: '40px',
                            textAlign: 'center',
                            color: 'var(--grey-medium)',
                            border: '3px dashed var(--grey-border)',
                            borderRadius: '30px'
                        }}>
                            No recent questions.
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

export default QA;
