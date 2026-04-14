import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Events = ({ userRole }) => {
    const [month, setMonth] = useState(new Date().getMonth());
    const [year, setYear] = useState(new Date().getFullYear());

    const [events, setEvents] = useState({
        '2024-05-15': { title: 'Math Final', type: 'academic' },
        '2024-05-20': { title: 'Sports Day', type: 'extra' },
        '2024-05-25': { title: 'Art Exhibition', type: 'extra' },
        '2024-06-01': { title: 'Graduation Ceremony', type: 'academic' }
    });

    const [showModal, setShowModal] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', date: '', type: 'academic' });

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const prevMonth = () => {
        if (month === 0) { setMonth(11); setYear(year - 1); }
        else setMonth(month - 1);
    };

    const nextMonth = () => {
        if (month === 11) { setMonth(0); setYear(year + 1); }
        else setMonth(month + 1);
    };

    const handleAdd = (e) => {
        e.preventDefault();
        setEvents({
            ...events,
            [newEvent.date]: { title: newEvent.title, type: newEvent.type }
        });
        setShowModal(false);
        setNewEvent({ title: '', date: '', type: 'academic' });
    };

    return (
        <div style={{ padding: '20px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '3rem', letterSpacing: '-2px' }}>
                    <CalendarIcon size={48} strokeWidth={2.5} />
                    Upcoming Events
                </h1>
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
                        + Pin Event
                    </motion.button>
                )}
            </div>

            <div className="card glass-panel" style={{ padding: '0', overflow: 'hidden', borderRadius: '40px', boxShadow: 'var(--shadow-lg)' }}>
                {/* Header - Gradient */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '30px',
                    background: 'linear-gradient(135deg, var(--primary-orange), var(--secondary-green))',
                    color: 'white'
                }}>
                    <button onClick={prevMonth} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', padding: '10px', cursor: 'pointer', color: 'white' }}>
                        <ChevronLeft size={32} strokeWidth={3} />
                    </button>
                    <h2 style={{ margin: 0, fontSize: '2.5rem', fontWeight: '900', color: 'white', letterSpacing: '-1px' }}>
                        {monthNames[month]} {year}
                    </h2>
                    <button onClick={nextMonth} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', padding: '10px', cursor: 'pointer', color: 'white' }}>
                        <ChevronRight size={32} strokeWidth={3} />
                    </button>
                </div>

                {/* Days Header */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(7, 1fr)',
                    textAlign: 'center',
                    padding: '20px',
                    background: 'var(--bg-color)',
                    borderBottom: '2px solid var(--grey-border)'
                }}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                        <div key={d} style={{ fontWeight: '800', color: 'var(--grey-dark)', fontSize: '1.1rem', textTransform: 'uppercase' }}>{d}</div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: '20px', gap: '15px', background: 'white' }}>

                    {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}

                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const event = events[dateStr];

                        return (
                            <motion.div
                                key={day}
                                whileHover={{ scale: 1.1, zIndex: 10 }}
                                style={{
                                    height: '140px',
                                    border: '2px solid var(--grey-light)',
                                    borderRadius: '20px', // Soft
                                    padding: '10px',
                                    position: 'relative',
                                    background: event ? (event.type === 'academic' ? 'var(--orange-light)' : 'var(--green-light)') : 'white',
                                    borderColor: event ? (event.type === 'academic' ? 'var(--primary-orange)' : 'var(--secondary-green)') : 'var(--grey-border)',
                                    cursor: event ? 'pointer' : 'default',
                                    transition: 'all 0.2s',
                                    overflow: 'hidden'
                                }}
                            >
                                <span style={{
                                    fontWeight: '800',
                                    fontSize: '1.2rem',
                                    color: event ? (event.type === 'academic' ? 'var(--primary-orange)' : 'var(--secondary-green)') : 'var(--grey-medium)'
                                }}>
                                    {day}
                                </span>
                                {event && (
                                    <div style={{
                                        marginTop: '10px',
                                        padding: '5px 10px',
                                        background: event.type === 'academic' ? 'var(--primary-orange)' : 'var(--secondary-green)',
                                        borderRadius: '10px', // pill-like
                                        color: 'white',
                                        fontWeight: '700',
                                        fontSize: '0.9rem',
                                        lineHeight: '1.2',
                                        display: 'block',
                                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                                    }}>
                                        {event.title}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>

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
                        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Pin Event</h2>
                        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Event Title</label>
                                <input
                                    type="text"
                                    value={newEvent.title}
                                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Date</label>
                                <input
                                    type="date"
                                    value={newEvent.date}
                                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Type</label>
                                <select
                                    value={newEvent.type}
                                    onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                >
                                    <option value="academic">Academic</option>
                                    <option value="extra">Extra-curricular</option>
                                </select>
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
                                    Pin
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Events;
