import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import {
  ArrowLeft,
  Target,
  MessageSquare,
  Reply,
  CheckSquare,
  BarChart2,
  Trash2,
  Briefcase,
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function CampaignDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [campaign, setCampaign] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchCampaign()
  }, [id])

  async function fetchCampaign() {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('id', id)
      .single()

    if (!error) setCampaign(data)
  }

  async function deleteCampaign() {
    if (!confirm('Delete this campaign?')) return

    await supabase.from('campaigns').delete().eq('id', id)
    navigate('/')
  }

  if (!campaign) {
    return <p style={{ color: '#94a3b8' }}>Loading campaign workspace...</p>
  }

  const tabs = [
    { key: 'overview', label: 'Overview', icon: <Briefcase size={16} /> },
    { key: 'icp', label: 'ICP', icon: <Target size={16} /> },
    { key: 'messaging', label: 'Messaging', icon: <MessageSquare size={16} /> },
    { key: 'replies', label: 'Replies', icon: <Reply size={16} /> },
    { key: 'tasks', label: 'Tasks', icon: <CheckSquare size={16} /> },
    { key: 'analytics', label: 'Analytics', icon: <BarChart2 size={16} /> },
  ]

  const boxStyle = {
    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.92))',
    border: '1px solid rgba(148, 163, 184, 0.16)',
    borderRadius: '18px',
    padding: '1.5rem',
    boxShadow: '0 24px 80px rgba(0, 0, 0, 0.25)',
  }

  const labelStyle = {
    color: '#94a3b8',
    fontSize: '0.78rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '0.5rem',
  }

  const textStyle = {
  color: '#e2e8f0',
  whiteSpace: 'pre-wrap',
  lineHeight: 1.8,
  fontSize: '0.95rem',
  textAlign: 'left',
}

  function Empty({ text }) {
    return (
      <div style={{ color: '#64748b', lineHeight: 1.7 }}>
        {text}
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(148, 163, 184, 0.16)',
            color: '#cbd5e1',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.65rem 0.9rem',
            borderRadius: '12px',
            fontWeight: 700,
          }}
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div style={{ flex: 1 }}>
          <h1 style={{ color: '#fff', margin: 0, fontSize: '2rem', letterSpacing: '-0.04em' }}>
            {campaign.name}
          </h1>
          <p style={{ color: '#94a3b8', marginTop: '0.35rem' }}>
            {campaign.client_name} • Campaign Workspace
          </p>
        </div>

        <button
          onClick={deleteCampaign}
          style={{
            background: 'rgba(127, 29, 29, 0.24)',
            border: '1px solid rgba(248, 113, 113, 0.25)',
            color: '#fca5a5',
            padding: '0.65rem 1rem',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 800,
          }}
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Client', value: campaign.client_name || 'Not set' },
          { label: 'Status', value: campaign.status || 'Active' },
          { label: 'Campaign Type', value: campaign.campaign_type || 'Manual' },
          { label: 'Daily Limit', value: `${campaign.daily_limit || '0'} connections` },
        ].map((item) => (
          <motion.div key={item.label} whileHover={{ y: -3 }} style={boxStyle}>
            <div style={labelStyle}>{item.label}</div>
            <div style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{item.value}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {tabs.map((tab) => {
          const active = activeTab === tab.key

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.65rem 1rem',
                borderRadius: '999px',
                border: active ? '1px solid rgba(77, 137, 255, 0.45)' : '1px solid rgba(148, 163, 184, 0.14)',
                cursor: 'pointer',
                background: active ? 'rgba(77, 137, 255, 0.16)' : 'rgba(15, 23, 42, 0.72)',
                color: active ? '#fff' : '#94a3b8',
                fontWeight: active ? 900 : 700,
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          )
        })}
      </div>

      <motion.div
  key={activeTab}
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.2 }}
  style={{
    ...boxStyle,
    textAlign: 'left',
  }}
>
    
        {activeTab === 'overview' && (
          <div>
            <div style={labelStyle}>Objective</div>
            {campaign.objective ? <div style={textStyle}>{campaign.objective}</div> : <Empty text="No campaign objective added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Daily Targets</div>
            {campaign.daily_targets ? <div style={textStyle}>{campaign.daily_targets}</div> : <Empty text="No daily targets added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Notes</div>
            {campaign.notes ? <div style={textStyle}>{campaign.notes}</div> : <Empty text="No notes added yet." />}
          </div>
        )}

        {activeTab === 'icp' && (
          <div>
            <div style={labelStyle}>ICP Roles</div>
            {campaign.icp_roles ? <div style={textStyle}>{campaign.icp_roles}</div> : <Empty text="No ICP roles added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Target Industries</div>
            {campaign.target_industries ? <div style={textStyle}>{campaign.target_industries}</div> : <Empty text="No target industries added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Avoid List</div>
            {campaign.avoid_list ? <div style={textStyle}>{campaign.avoid_list}</div> : <Empty text="No avoid list added yet." />}
          </div>
        )}

        {activeTab === 'messaging' && (
          <div>
            <div style={labelStyle}>Message Sequence</div>
            {campaign.message_sequence || campaign.sop ? (
              <div style={textStyle}>{campaign.message_sequence || campaign.sop}</div>
            ) : (
              <Empty text="No message sequence added yet." />
            )}
          </div>
        )}

        {activeTab === 'replies' && (
          <div>
            <div style={labelStyle}>Reply Frameworks</div>
            {campaign.reply_frameworks ? <div style={textStyle}>{campaign.reply_frameworks}</div> : <Empty text="No reply frameworks added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Booking Process</div>
            {campaign.booking_process ? <div style={textStyle}>{campaign.booking_process}</div> : <Empty text="No booking process added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Escalation Process</div>
            {campaign.escalation_process ? <div style={textStyle}>{campaign.escalation_process}</div> : <Empty text="No escalation process added yet." />}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div>
            <div style={labelStyle}>Daily Checklist</div>
            {campaign.daily_checklist ? <div style={textStyle}>{campaign.daily_checklist}</div> : <Empty text="No daily checklist added yet." />}

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Resources</div>
            {campaign.resources ? <div style={textStyle}>{campaign.resources}</div> : <Empty text="No resources added yet." />}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {[
              { label: 'Connection Rate', value: campaign.connection_rate || '0%' },
              { label: 'Reply Rate', value: campaign.reply_rate || '0%' },
              { label: 'Meetings Booked', value: campaign.meetings_booked || '0' },
            ].map((stat) => (
              <div key={stat.label} style={{ background: 'rgba(2, 6, 23, 0.8)', border: '1px solid rgba(148, 163, 184, 0.12)', borderRadius: '16px', padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ color: '#4D89FF', fontSize: '1.9rem', fontWeight: 900 }}>{stat.value}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.35rem', fontWeight: 700 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
