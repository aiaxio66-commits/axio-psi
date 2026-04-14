import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = ({ setUsername, setUserRole }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState('');
    const [pass, setPass] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        // Define role based on credentials
        if (user === '10' && pass === '10') {
            setUserRole('Teacher');
            setUsername('Teacher 10'); // Optionally set specific name
        } else {
            setUserRole('Student');
            setUsername(user || 'Student');
        }

        // Simulate login
        navigate('/dashboard');
    };

    return (
        <div style={{
            display: 'flex',
            height: '100vh',
            width: '100vw',
            background: 'var(--bg-color)',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Shape */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-20%',
                width: '100%',
                height: '200%',
                background: 'linear-gradient(135deg, var(--orange-light), var(--green-light))',
                borderRadius: '50%',
                zIndex: 0
            }} />

            {/* Main Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, type: 'spring' }}
                style={{
                    display: 'flex',
                    width: '1000px',
                    height: '650px',
                    borderRadius: '40px', // Softer
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-lg)',
                    background: 'white',
                    zIndex: 1,
                    border: '4px solid white'
                }}
            >

                {/* Left Side (Image/Logo) - Green/Orange Gradient */}
                <div style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, var(--secondary-green), var(--primary-orange))',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '60px',
                    position: 'relative',
                    color: 'white'
                }} className="glass-panel">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: '6rem', margin: 0, fontWeight: '900', letterSpacing: '-4px', lineHeight: 1, color: 'white' }}
                    >
                        PSI
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        style={{ fontSize: '1.5rem', fontWeight: '600', opacity: 0.9, textAlign: 'center', maxWidth: '300px' }}
                    >
                        Pearling School International
                    </motion.p>

                    {/* Decorative Circles */}
                    <div style={{
                        position: 'absolute',
                        width: '300px',
                        height: '300px',
                        border: '2px solid rgba(255,255,255,0.2)',
                        borderRadius: '50%',
                        top: '-100px',
                        left: '-100px'
                    }} />
                    <div style={{
                        position: 'absolute',
                        width: '200px',
                        height: '200px',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '50%',
                        bottom: '-50px',
                        right: '-50px'
                    }} />
                </div>

                {/* Right Side (Login Form) - "The Portal" */}
                <div style={{
                    flex: 1,
                    padding: '80px', // More space
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative'
                }}>
                    <h2 style={{
                        color: 'var(--primary-orange)',
                        marginBottom: '10px',
                        fontSize: '2.5rem',
                        fontWeight: '800',
                        letterSpacing: '-1px'
                    }}>Welcome Back</h2>
                    <p style={{ color: 'var(--grey-medium)', marginBottom: '50px', fontSize: '1.2rem' }}>Please sign in to continue.</p>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-primary)', fontWeight: 700 }}>Username</label>
                            <input
                                type="text"
                                value={user}
                                onChange={(e) => setUser(e.target.value)}
                                placeholder="Enter your username"
                                style={{
                                    padding: '16px 24px',
                                    fontSize: '1.1rem',
                                    background: 'var(--grey-light)',
                                    border: '2px solid transparent'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-primary)', fontWeight: 700 }}>Password</label>
                            <input
                                type="password"
                                value={pass}
                                onChange={(e) => setPass(e.target.value)}
                                placeholder="••••••••"
                                style={{
                                    padding: '16px 24px',
                                    fontSize: '1.1rem',
                                    background: 'var(--grey-light)',
                                    border: '2px solid transparent'
                                }}
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            style={{
                                padding: '18px',
                                borderRadius: '999px',
                                border: 'none',
                                background: 'var(--primary-orange)',
                                color: 'white',
                                fontSize: '1.2rem',
                                fontWeight: '800',
                                cursor: 'pointer',
                                marginTop: '30px',
                                boxShadow: '0 10px 20px rgba(255, 127, 17, 0.3)'
                            }}
                        >
                            Log In
                        </motion.button>
                    </form>

                    {/* Watermark - AXIO */}
                    <div style={{
                        position: 'fixed', // Relocate to complete bottom right of screen
                        bottom: '20px',
                        right: '20px',
                        opacity: 0.1,
                        fontSize: '3rem',
                        fontWeight: '900',
                        color: 'var(--text-primary)',
                        letterSpacing: '5px',
                        pointerEvents: 'none',
                        zIndex: 10
                    }}>
                        AXIO
                    </div>
                </div>

            </motion.div>
        </div>
    );
};

export default Login;
