import React from 'react';
import { motion } from 'framer-motion';

const Notifications = () => {
    const notifications = [
        { id: 1, text: "Math Test on Monday 15th", date: "Today 10:30 AM", type: 'urgent' },
        { id: 2, text: "New homework uploaded for Physics", date: "Yesterday 2:00 PM", type: 'info' },
        { id: 3, text: "School trip forms due tomorrow", date: "Monday 9:00 AM", type: 'warning' },
        { id: 4, text: "Welcome to the new semester!", date: "Sunday 8:00 AM", type: 'success' },
    ];

    const getTypeStyles = (type) => {
        switch (type) {
            case 'urgent': return { color: 'var(--primary-orange)', border: 'var(--primary-orange)', bg: 'var(--orange-light)' };
            case 'info': return { color: 'var(--grey-dark)', border: 'var(--grey-medium)', bg: 'var(--grey-light)' };
            case 'warning': return { color: 'var(--text-primary)', border: 'var(--grey-dark)', bg: 'var(--bg-color)' }; // Dark, serious
            case 'success': return { color: 'var(--secondary-green)', border: 'var(--secondary-green)', bg: 'var(--green-light)' };
            default: return { color: 'var(--grey-medium)', border: 'var(--grey-border)', bg: 'white' };
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ marginBottom: '40px', fontSize: '3rem', letterSpacing: '-2px' }}>Notifications</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '800px', margin: '0 0' }}>
                {notifications.map((notif, index) => {
                    const styles = getTypeStyles(notif.type);
                    return (
                        <motion.div
                            key={notif.id}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, type: 'spring' }}
                            style={{
                                background: styles.bg,
                                borderLeft: `8px solid ${styles.border}`, // Bolder accent
                                padding: '30px',
                                borderRadius: '20px',
                                boxShadow: 'var(--shadow-sm)',
                                position: 'relative',
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center'
                            }}
                        >
                            <p style={{
                                margin: '0 0 10px 0',
                                fontSize: '1.4rem',
                                fontWeight: '700',
                                color: 'var(--text-primary)'
                            }}>
                                {notif.text}
                            </p>
                            <span style={{
                                fontSize: '1rem',
                                color: styles.color,
                                opacity: 1,
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}>
                                {notif.date} • {notif.type}
                            </span>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default Notifications;
