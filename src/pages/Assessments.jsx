import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Assessments = ({ userRole }) => {
    const [selectedSubject, setSelectedSubject] = useState('All');
    const subjects = ['All', 'Math', 'Physics', 'Chemistry', 'English'];

    const [assessments, setAssessments] = useState([
        { id: 1, subject: 'Math', title: 'Calculus Final', date: 'June 15', content: ['Derivatives', 'Integrals', 'Limits'] },
        { id: 2, subject: 'Physics', title: 'Midterm Project', date: 'May 20', content: ['Forces', 'Motion', 'Energy'] },
        { id: 3, subject: 'English', title: 'Essay Submission', date: 'May 22', content: ['Thesis', 'References', 'Formatting'] },
        { id: 4, subject: 'Chemistry', title: 'Lab Report', date: 'May 25', content: ['Periodic Table', 'Reactions'] },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [newAssessment, setNewAssessment] = useState({ subject: 'Math', title: '', date: '' });

    const getSubjectColor = (subject) => {
        switch (subject) {
            case 'Math': return 'var(--primary-orange)';
            case 'Physics': return 'var(--secondary-green)';
            case 'Chemistry': return 'var(--grey-dark)';
            default: return 'var(--grey-medium)';
        }
    };

    const handleAdd = (e) => {
        e.preventDefault();
        setAssessments([...assessments, {
            ...newAssessment,
            id: Date.now(),
            content: ['New Assessment']
        }]);
        setShowModal(false);
        setNewAssessment({ subject: 'Math', title: '', date: '' });
    };

    const filteredAssessments = selectedSubject === 'All'
        ? assessments
        : assessments.filter(a => a.subject === selectedSubject);

    return (
        <div style={{ padding: '20px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <h1 style={{ fontSize: '3rem', letterSpacing: '-2px' }}>Key Assessments</h1>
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
                            + Add Assessment
                        </motion.button>
                    )}
                </div>

                {/* Subject Filter - Soft & Bold */}
                <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    style={{
                        padding: '15px 30px',
                        borderRadius: '999px',
                        border: '3px solid var(--grey-border)',
                        background: 'var(--card-bg)',
                        color: 'var(--text-primary)',
                        fontSize: '1.2rem',
                        fontWeight: '800',
                        cursor: 'pointer',
                        width: 'auto',
                        minWidth: '200px',
                        boxShadow: 'var(--shadow-sm)'
                    }}
                >
                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>

            <div className="grid-cards">
                {filteredAssessments.map((assessment, index) => (
                    <motion.div
                        key={assessment.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1, type: 'spring' }}
                        className="card"
                        style={{
                            borderTop: `8px solid ${getSubjectColor(assessment.subject)}`, // Bolder top border
                            borderRadius: '30px', // Softer
                            padding: '30px'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <span style={{
                                fontWeight: '900',
                                color: getSubjectColor(assessment.subject),
                                fontSize: '1.2rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}>
                                {assessment.subject}
                            </span>
                            <span style={{
                                background: 'var(--grey-light)',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                fontSize: '1rem',
                                fontWeight: '700',
                                color: 'var(--text-secondary)'
                            }}>
                                {assessment.date}
                            </span>
                        </div>

                        <h3 style={{ marginBottom: '20px', fontSize: '1.8rem', lineHeight: '1.2' }}>{assessment.title}</h3>

                        <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                            {assessment.content.map((item, i) => (
                                <li key={i} style={{ marginBottom: '8px', fontSize: '1.1rem', fontWeight: '500' }}>{item}</li>
                            ))}
                        </ul>

                        <button style={{
                            marginTop: '20px',
                            width: '100%',
                            padding: '12px',
                            borderRadius: '15px',
                            border: 'none',
                            background: 'var(--bg-color)',
                            color: 'var(--text-primary)',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            transition: 'background 0.2s'
                        }}
                            onMouseOver={(e) => e.target.style.background = 'var(--grey-border)'}
                            onMouseOut={(e) => e.target.style.background = 'var(--bg-color)'}
                        >
                            View Details
                        </button>
                    </motion.div>
                ))}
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
                        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Add Assessment</h2>
                        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Subject</label>
                                <select
                                    value={newAssessment.subject}
                                    onChange={(e) => setNewAssessment({ ...newAssessment, subject: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                >
                                    {subjects.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Title</label>
                                <input
                                    type="text"
                                    value={newAssessment.title}
                                    onChange={(e) => setNewAssessment({ ...newAssessment, title: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Date</label>
                                <input
                                    type="text"
                                    value={newAssessment.date}
                                    onChange={(e) => setNewAssessment({ ...newAssessment, date: e.target.value })}
                                    placeholder="e.g. May 20"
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

export default Assessments;
