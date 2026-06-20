import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Plus, BarChart3, BookOpen, Settings } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Sidebar() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/new-campaign', label: 'New Campaign', icon: <Plus size={18} /> },
  ]

  const extraItems = [
    { label: 'Analytics', icon: <BarChart3 size={18} /> },
    { label: 'Knowledge Base', icon: <BookOpen size={18} /> },
    { label: 'Settings', icon: <Settings size={18} /> },
  ]

  return (
    <aside style={{ width: '280px', minHeight: '100vh', padding: '1.5rem', borderRight: '1px solid rgba(148, 163, 184, 0.14)', background: 'rgba(2, 6, 23, 0.78)', backdropFilter: 'blur(18px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.06em', lineHeight: 1 }}>
          <span style={{ color: '#ffffff' }}>METRO</span>
          <span style={{ color: '#4D89FF' }}>SPIRE</span>
        </div>
        <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.5rem', fontWeight: 500 }}>
          Outreach Operating System
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path
          return (
            <Link key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.18 }} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.85rem 1rem', borderRadius: '14px', color: active ? '#fff' : '#cbd5e1', background: active ? 'linear-gradient(135deg, rgba(77, 137, 255, 0.95), rgba(77, 137, 255, 0.45))' : 'transparent', border: active ? '1px solid rgba(77, 137, 255, 0.45)' : '1px solid transparent', boxShadow: active ? '0 18px 45px rgba(77, 137, 255, 0.22)' : 'none', fontWeight: active ? 800 : 600 }}>
                {item.icon}
                {item.label}
              </motion.div>
            </Link>
          )
        })}

        <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1rem 0' }} />

        {extraItems.map((item) => (
          <motion.div key={item.label} whileHover={{ x: 4 }} transition={{ duration: 0.18 }} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.85rem 1rem', borderRadius: '14px', color: '#64748b', fontWeight: 600, cursor: 'not-allowed' }}>
            {item.icon}
            {item.label}
          </motion.div>
        ))}
      </nav>
    </aside>
  )
}
