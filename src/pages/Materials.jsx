import React, { useState } from 'react';
import { Folder, FileText, Download, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Materials = ({ userRole }) => {
    const [currentFolder, setCurrentFolder] = useState(null); // 'Math', 'Physics', etc.

    const subjects = [
        { name: 'Math', color: 'var(--primary-orange)' },
        { name: 'Physics', color: 'var(--secondary-green)' },
        { name: 'Chemistry', color: 'var(--grey-dark)' }, // Use dark grey for variety but keep palette strict
        { name: 'English', color: 'var(--primary-orange)' },
        { name: 'History', color: 'var(--secondary-green)' },
    ];

    const [files, setFiles] = useState({
        'Math': [
            { name: 'Calculus Syllabus.pdf', size: '2.5 MB' },
            { name: 'Week 1 - Limits.pptx', size: '5.1 MB' },
            { name: 'Practice Exam 1.docx', size: '1.2 MB' },
        ],
        'Physics': [
            { name: 'Lab Safety Guide.pdf', size: '1.0 MB' },
            { name: 'Chapter 3 - Forces.pdf', size: '3.4 MB' },
        ],
    });

    const [showModal, setShowModal] = useState(false);
    const [newMaterial, setNewMaterial] = useState({ subject: 'Math', file: '', teacher: '' });

    const handleDownload = (fileName) => {
        alert(`Downloading ${fileName}...`);
    };

    const handleUpload = (e) => {
        e.preventDefault();
        const existing = files[newMaterial.subject] || [];
        setFiles({
            ...files,
            [newMaterial.subject]: [...existing, { name: newMaterial.file, size: '1.0 MB' }]
        });
        setShowModal(false);
        setNewMaterial({ subject: 'Math', file: '', teacher: '' });
    };

    return (
        <div style={{ padding: '20px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {currentFolder && (
                        <button
                            onClick={() => setCurrentFolder(null)}
                            style={{
                                marginRight: '20px',
                                background: 'var(--card-bg)',
                                border: '2px solid var(--grey-border)',
                                borderRadius: '50%',
                                padding: '10px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <ArrowLeft size={24} color="var(--text-primary)" strokeWidth={3} />
                        </button>
                    )}
                    <h1 style={{ fontSize: '3rem', letterSpacing: '-2px', margin: 0 }}>
                        {currentFolder ? currentFolder : 'Materials'}
                    </h1>
                </div>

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
                        + Upload Material
                    </motion.button>
                )}
            </div>

            <div className="grid-cards">
                {!currentFolder ? (
                    subjects.map((subject, index) => (
                        <motion.div
                            key={subject.name}
                            onClick={() => setCurrentFolder(subject.name)}
                            whileHover={{ scale: 1.03, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            className="card"
                            style={{
                                cursor: 'pointer',
                                background: 'white',
                                color: subject.color,
                                padding: '40px',
                                borderRadius: '30px', // Softer
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '220px',
                                border: `4px solid ${subject.color}`, // Bold border
                                boxShadow: 'var(--shadow-md)'
                            }}
                        >
                            <Folder size={80} color={subject.color} strokeWidth={2.5} fill={subject.color} fillOpacity={0.1} />
                            <h2 style={{ marginTop: '20px', fontSize: '1.8rem', color: 'var(--text-primary)', fontWeight: '800' }}>{subject.name}</h2>
                        </motion.div>
                    ))
                ) : (
                    (files[currentFolder] || []).map((file, index) => (
                        <motion.div
                            key={file.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="card"
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '30px',
                                borderRadius: '25px',
                                borderLeft: `10px solid ${subjects.find(s => s.name === currentFolder)?.color}`, // Bold indicator
                                marginBottom: '20px' // spacing manually if not grid? Grid is fine.
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <div style={{
                                    background: 'var(--bg-color)',
                                    padding: '15px',
                                    borderRadius: '15px',
                                    marginRight: '20px'
                                }}>
                                    <FileText size={40} color="var(--grey-dark)" strokeWidth={2.5} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800' }}>{file.name}</h3>
                                    <span style={{ fontSize: '1rem', color: 'var(--grey-medium)', fontWeight: '500' }}>{file.size}</span>
                                </div>
                            </div>

                            <motion.button
                                onClick={() => handleDownload(file.name)}
                                whileHover={{ scale: 1.1, backgroundColor: 'var(--grey-light)' }}
                                whileTap={{ scale: 0.9 }}
                                style={{
                                    background: 'transparent',
                                    border: '2px solid var(--grey-border)',
                                    borderRadius: '50%',
                                    padding: '12px',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s',
                                    color: 'var(--text-primary)'
                                }}
                            >
                                <Download size={24} strokeWidth={3} />
                            </motion.button>
                        </motion.div>
                    ))
                )}
            </div>

            {currentFolder && (!files[currentFolder] || files[currentFolder].length === 0) && (
                <p style={{ textAlign: 'center', marginTop: '40px', color: 'var(--grey-medium)', fontSize: '1.2rem', fontWeight: '600' }}>No files uploaded yet.</p>
            )}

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
                        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Upload Material</h2>
                        <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Subject</label>
                                <select
                                    value={newMaterial.subject}
                                    onChange={(e) => setNewMaterial({ ...newMaterial, subject: e.target.value })}
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                >
                                    {subjects.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>File Name (Mock)</label>
                                <input
                                    type="text"
                                    value={newMaterial.file}
                                    onChange={(e) => setNewMaterial({ ...newMaterial, file: e.target.value })}
                                    placeholder="e.g. Chapter 1.pdf"
                                    style={{ width: '100%', padding: '15px', borderRadius: '15px', border: '2px solid var(--grey-border)', background: 'var(--bg-color)' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Teacher Name</label>
                                <input
                                    type="text"
                                    value={newMaterial.teacher}
                                    onChange={(e) => setNewMaterial({ ...newMaterial, teacher: e.target.value })}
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
                                    Upload
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Materials;
