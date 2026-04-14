import React, { useState } from 'react';
import { Search, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ username, toggleTheme, isDarkMode }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const recentQuestions = [
        "When is the math final?",
        "Upload assignment for Physics",
        "Check my grades",
        "School calendar events"
    ];

    return (
        <div className="dashboard-container" style={{ padding: '0', height: '100%', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '80px' }}>
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ fontSize: '3.5rem', fontWeight: '900', letterSpacing: '-2px', marginLeft: '60px' }} // Added marginLeft
                >
                    What's up, <span className="text-orange">{username || 'Omar'}</span>
                </motion.h1>

                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'var(--card-bg)',
                        border: '2px solid var(--grey-border)',
                        cursor: 'pointer',
                        padding: '15px',
                        borderRadius: '50%',
                        boxShadow: 'var(--shadow-sm)',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    className="hover:shadow-md"
                >
                    {isDarkMode ? <Sun size={32} color="#fbbf24" strokeWidth={3} /> : <Moon size={32} color="#4b5563" strokeWidth={3} />}
                </button>
            </div>

            {/* Center Content */}
            <div className="center-content" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
            }}>


                {/* Animated PSI Logo - Image Replacement */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, type: 'spring' }}
                    style={{ marginBottom: '40px' }}
                >
                    <img
                        src="/psi-logo.png" // Assumes file is in public/ folder
                        alt="PSI Logo"
                        style={{
                            maxWidth: '400px',
                            width: '100%',
                            height: 'auto',
                            objectFit: 'contain'
                        }}
                        // Fallback if image not found to text
                        onError={(e) => {
                            e.target.style.display = 'none'; // Hide broken image
                            // We could show text here but user wanted image only.
                            // Actually let's fallback to a placeholder service just in case so it's not empty
                            // e.target.src = "https://placehold.co/400x200?text=Place+Image+Here"; 
                            // e.target.style.display = 'block';
                        }}
                    />
                    {/* Text fallback if image missing (script logic controlled) - simplified to just image tag for now */}
                </motion.div>

                {/* AI Search Bar - Soft & Bold */}
                <div className="search-container" style={{ width: '100%', maxWidth: '800px', position: 'relative' }}>
                    <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--card-bg)',
                        borderRadius: '999px', // Pill
                        padding: '20px 30px',
                        boxShadow: 'var(--shadow-lg)',
                        border: '2px solid var(--grey-border)'
                    }}>
                        <Search size={32} color="var(--grey-medium)" strokeWidth={3} />
                        <input
                            type="text"
                            placeholder="Ask anything..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                border: 'none',
                                outline: 'none',
                                width: '100%',
                                padding: '10px 20px',
                                fontSize: '1.5rem',
                                backgroundColor: 'transparent',
                                fontWeight: '700',
                                color: 'var(--text-primary)',
                                borderRadius: '0', // reset input radius
                                boxShadow: 'none' // reset input shadow
                            }}
                        />
                    </div>

                    {/* Recent Questions - Quick Actions */}
                    <div className="recent-questions" style={{ marginTop: '30px', display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {recentQuestions.map((q, index) => (
                            <motion.button
                                key={index}
                                whileHover={{ scale: 1.05, backgroundColor: 'var(--primary-orange)', color: 'white', borderColor: 'transparent' }}
                                whileTap={{ scale: 0.95 }}
                                style={{
                                    padding: '12px 25px',
                                    borderRadius: '999px',
                                    border: '2px solid var(--grey-border)',
                                    background: 'var(--card-bg)',
                                    color: 'var(--grey-dark)',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    fontWeight: '700',
                                    transition: 'all 0.2s',
                                    boxShadow: 'var(--shadow-sm)'
                                }}
                            >
                                {q}
                            </motion.button>
                        ))}
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;
