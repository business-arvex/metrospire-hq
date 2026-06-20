import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Plus, BarChart3, BookOpen, Settings } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Sidebar() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
    { path: '/new-campaign', label: 'New Campaign', icon: <Plus size={17} /> },
  ]

  const extraItems = [
    { label: 'Analytics', icon: <BarChart3 size={17} /> },
    { label: 'Knowledge Base', icon: <BookOpen size={17} /> },
    { label: 'Settings', icon: <Settings size={17} /> },
  ]

  return (
    <aside
      style={{
        width: '260px',
        minHeight: '100vh',
        padding: '1.25rem',
        borderRight: '1px solid rgba(148, 163, 184, 0.1)',
        background: 'rgba(2, 6, 23, 0.92)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          marginBottom: '2rem',
          padding: '0.75rem 0.5rem 1.25rem',
          borderBottom: '1px solid rgba(148, 163, 184, 0.08)',
        }}
      >
        <div
          style={{
            fontSize: '1.2rem',
            fontWeight: 950,
            letterSpacing: '-0.06em',
            lineHeight: 1,
          }}
        >
          <span style={{ color: '#ffffff' }}>METRO</span>
          <span style={{ color: '#4D89FF' }}>SPIRE</span>
        </div>

        <div
          style={{
            color: '#64748b',
            fontSize: '0.74rem',
            marginTop: '0.5rem',
            fontWeight: 700,
          }}
        >
          Outreach Operating System
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path

          return (
            <Link key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ x: 3 }}
                transition={{ duration: 0.16 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.72rem 0.8rem',
                  borderRadius: '10px',
                  color: active ? '#ffffff' : '#94a3b8',
                  background: active ? 'rgba(77, 137, 255, 0.13)' : 'transparent',
                  border: active ? '1px solid rgba(77, 137, 255, 0.18)' : '1px solid transparent',
                  fontWeight: active ? 900 : 750,
                  fontSize: '0.92rem',
                }}
              >
                <span style={{ color: active ? '#4D89FF' : '#64748b', display: 'flex' }}>
                  {item.icon}
                </span>
                {item.label}
              </motion.div>
            </Link>
          )
        })}

        <div
          style={{
            height: 1,
            background: 'rgba(148, 163, 184, 0.08)',
            margin: '1rem 0',
          }}
        />

        {extraItems.map((item) => (
          <motion.div
            key={item.label}
            whileHover={{ x: 3 }}
            transition={{ duration: 0.16 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.72rem 0.8rem',
              borderRadius: '10px',
              color: '#475569',
              fontWeight: 750,
              fontSize: '0.92rem',
              cursor: 'not-allowed',
            }}
          >
            <span style={{ color: '#475569', display: 'flex' }}>{item.icon}</span>
            {item.label}
          </motion.div>
        ))}
      </nav>
    </aside>
  )
}