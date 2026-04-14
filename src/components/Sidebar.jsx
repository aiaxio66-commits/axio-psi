import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Bell,
  ShieldCheck,
  BookOpen,
  Folder,
  Calendar,
  HelpCircle,
  User,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/notifications', name: 'Notifications', icon: Bell },
    { path: '/assessments', name: 'Key Assessments', icon: ShieldCheck },
    { path: '/homework', name: 'Homeworks', icon: BookOpen },
    { path: '/materials', name: 'Material', icon: Folder },
    { path: '/events', name: 'Upcoming Events', icon: Calendar },
    { path: '/qa', name: 'Q&A', icon: HelpCircle },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <motion.div
      className="sidebar glass-panel"
      initial={{ width: '80px' }}
      whileHover={{ width: '280px' }} // Wider for boldness
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      style={{
        height: '90vh', // 90% height
        position: 'fixed',
        left: '20px',
        top: '5vh', // 5% top + 90% height + 5% bottom = 100% (equidistant)
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '30px 15px',
        zIndex: 1000,
        backgroundColor: 'var(--card-bg)',
        borderRadius: '40px', // Extra soft
        boxShadow: 'var(--shadow-lg)',
        border: '2px solid var(--grey-border)'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Section */}
      <div className="menu-items" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              textDecoration: 'none',
              // Active: Bold Orange Pill, Inactive: Grey Text
              color: isActive ? 'white' : 'var(--grey-medium)',
              background: isActive ? 'var(--primary-orange)' : 'transparent',
              // Soft bold layout
              padding: '14px',
              borderRadius: '20px', // Soft Pill
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              fontWeight: isActive ? 800 : 600, // Very Bold Active
              boxShadow: isActive ? '0 10px 20px -5px rgba(255,127,17, 0.4)' : 'none'
            })}
          >
            <item.icon size={28} strokeWidth={2.5} style={{ minWidth: '28px' }} />
            <AnimatePresence>
              {hovered && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 10 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  style={{ marginLeft: '15px', fontSize: '1.1rem', letterSpacing: '-0.02em' }}
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="bottom-items" style={{ display: 'flex', flexDirection: 'column', gap: '15px', borderTop: '2px solid var(--grey-light)', paddingTop: '20px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          padding: '14px',
          borderRadius: '20px',
          cursor: 'pointer',
          color: 'var(--grey-dark)',
          fontWeight: 700
        }}>
          <User size={28} strokeWidth={2.5} style={{ minWidth: '28px' }} />
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 10 }}
                exit={{ opacity: 0, x: -10 }}
                style={{ marginLeft: '15px', fontSize: '1.1rem' }}
              >
                Profile
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '14px',
            borderRadius: '20px',
            cursor: 'pointer',
            color: 'var(--primary-orange)', // Orange for logout instead of Red
            fontWeight: 700
          }}>
          <LogOut size={28} strokeWidth={2.5} style={{ minWidth: '28px' }} />
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 10 }}
                exit={{ opacity: 0, x: -10 }}
                style={{ marginLeft: '15px', fontSize: '1.1rem' }}
              >
                Log Out
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
