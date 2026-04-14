import React, { useState } from 'react';
import { Check, X, Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Homework = ({ userRole }) => {
    const [view, setView] = useState('upcoming'); // 'upcoming', 'done', 'missing'

    const [homeworks, setHomeworks] = useState([
        { id: 1, subject: 'Math', title: 'Calculus Exercises p.12', dueDate: 'Today', status: 'missing' },
        { id: 2, subject: 'Physics', title: 'Projectile Motion Lab', dueDate: 'Tomorrow', status: 'upcoming' },
        { id: 3, subject: 'History', title: 'World War II Summary', dueDate: '2 Days', status: 'upcoming' },
        { id: 4, subject: 'English', title: 'Read Chapter 4', dueDate: 'Done', status: 'done' },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [newHomework, setNewHomework] = useState({ subject: 'Math', title: '', dueDate: '' });
    const subjects = ['Math', 'Physics', 'History', 'English', 'Chemistry'];

    const handleAdd = (e) => {
        e.preventDefault();
        setHomeworks([...homeworks, {
            ...newHomework,
            id: Date.now(),
            status: 'upcoming'
        }]);
        setShowModal(false);
        setNewHomework({ subject: 'Math', title: '', dueDate: '' });
    };

    const filteredHomeworks = homeworks.filter(h => h.status === view || (view === 'upcoming' && h.status === 'upcoming'));

    const getStatusColor = (status) => {
        if (status === 'done') return 'var(--secondary-green)';
        if (status === 'missing') return 'var(--grey-dark)';
        return 'var(--primary-orange)';
    };

    const getStatusIcon = (status) => {
        if (status === 'done') return <Check size={28} color="white" strokeWidth={3} />;
        if (status === 'missing') return <AlertTriangle size={28} color="white" strokeWidth={3} />;
        return <Clock size={28} color="white" strokeWidth={3} />;
    };

    return (
        <div style={{ padding: '20px', position: 'relative' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '3rem', letterSpacing: '-2px' }}>Homework</h1>
                    {userRole === 'Teacher' && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowModal(true)}
                            style={{
                                padding: '10px 20px',
                                borderRadius: '999px',
                                border: 'none',
                                background: 'var(--primary-orange)',
                                color: 'white',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                boxShadow: '0 4px 10px rgba(255, 127, 17, 0.3)'
                            }}
                        >
                            + Add Homework
                        </motion.button>
                    )}
                </div>

                {/* View Options - Pill Buttons */}
                <div style={{ display: 'flex', gap: '15px', padding: '5px', background: 'var(--card-bg)', borderRadius: '999px', width: 'fit-content', boxShadow: 'var(--shadow-sm)' }}>
                    {['upcoming', 'done', 'missing'].map(v => (
                        <motion.button
                            key={v}
                            onClick={() => setView(v)}
                            layout
                            style={{
                                padding: '12px 30px',
                                borderRadius: '999px',
                                border: 'none',
                                background: view === v ? (v === 'done' ? 'var(--secondary-green)' : v === 'missing' ? 'var(--grey-dark)' : 'var(--primary-orange)') : 'transparent',
                                color: view === v ? 'white' : 'var(--text-secondary)',
                                cursor: 'pointer',
                                fontWeight: '800',
                                fontSize: '1.1rem',
                                textTransform: 'capitalize',
                                transition: 'all 0.2s',
                                boxShadow: view === v ? '0 4px 12px rgba(0,0,0,0.2)' : 'none'
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {v}
                        </motion.button>
                    ))}
                </div>
            </div>

            <motion.div layout className="grid-cards">
                <AnimatePresence>
                    {filteredHomeworks.map((hw, index) => (
                        <motion.div
                            key={hw.id}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3 }}
                            className="card"
                            style={{
                                position: 'relative',
                                overflow: 'hidden',
                                padding: '30px',
                                borderRadius: '30px',
                                background: 'var(--card-bg)',
                                border: 'none'
                            }}
                        >
                            {/* Status Stripe */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '12px',
                                height: '100%',
                                backgroundColor: getStatusColor(hw.status)
                            }} />

                            <div style={{ paddingLeft: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
                                    <span style={{
                                        fontWeight: '900',
                                        color: getStatusColor(hw.status),
                                        fontSize: '1rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        {hw.subject}
                                    </span>

                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: getStatusColor(hw.status),
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                                    }}>
                                        {getStatusIcon(hw.status)}
                                    </div>
                                </div>

                                <h3 style={{ marginBottom: '15px', fontSize: '1.8rem', lineHeight: '1.2' }}>{hw.title}</h3>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 'auto' }}>
                                    <span style={{
                                        fontSize: '1.1rem',
                                        color: 'var(--grey-medium)',
                                        fontWeight: '600',
                                        background: 'var(--grey-light)',
                                        padding: '8px 16px',
                                        borderRadius: '12px'
                                    }}>
                                        Due: {hw.dueDate}
                                    </span>
                                </div>

                                {hw.status !== 'done' && (
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        style={{
                                            marginTop: '25px',
                                            padding: '12px 20px',
                                            borderRadius: '999px',
                                            border: '2px solid var(--grey-border)',
                                            background: 'transparent',
                                            color: 'var(--text-primary)',
                                            cursor: 'pointer',
                                            fontWeight: 800,
                                            width: '100%',
                                            fontSize: '1rem'
                                        }}
                                        onMouseOver={(e) => {
                                            e.target.style.background = 'var(--secondary-green)';
                                            e.target.style.color = 'white';
                                            e.target.style.borderColor = 'transparent';
                                            e.target.innerText = 'Mark as Done';
                                        }}
                                        onMouseOut={(e) => {
                                            e.target.style.background = 'transparent';
                                            e.target.style.color = 'var(--text-primary)';
                                            e.target.style.borderColor = 'var(--grey-border)';
                                            e.target.innerText = 'Mark as Done'; // Keep text same or change back
                                        }}
                                    >
                                        Mark as Done
                                    </motion.button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        style={{
                            background: 'var(--card-bg)',
                            padding: '40px',
                            borderRadius: '30px',
                            width: '500px',
                            maxWidth: '90%',
                            boxShadow: 'var(--shadow-lg)'
                        }}
                    >
                        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Add Homework</h2>
                        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Subject</label>
                                <select
                                    value={newHomework.subject}
                                    onChange={(e) => setNewHomework({ ...newHomework, subject: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                >
                                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Details</label>
                                <input
                                    type="text"
                                    value={newHomework.title}
                                    onChange={(e) => setNewHomework({ ...newHomework, title: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Due Date</label>
                                <input
                                    type="text"
                                    value={newHomework.dueDate}
                                    onChange={(e) => setNewHomework({ ...newHomework, dueDate: e.target.value })}
                                    placeholder="e.g. Tomorrow"
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                    required
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    style={{
                                        flex: 1,
                                        padding: '15px',
                                        borderRadius: '999px',
                                        border: 'none',
                                        background: 'var(--grey-light)',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    style={{
                                        flex: 1,
                                        padding: '15px',
                                        borderRadius: '999px',
                                        border: 'none',
                                        background: 'var(--secondary-green)',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Add
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Homework;
