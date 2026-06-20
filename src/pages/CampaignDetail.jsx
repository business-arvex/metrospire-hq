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
  Pencil,
  Save,
  X,
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function CampaignDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [campaign, setCampaign] = useState(null)
  const [editForm, setEditForm] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchCampaign()
  }, [id])

  async function fetchCampaign() {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('id', id)
      .single()

    if (!error) {
      setCampaign(data)
      setEditForm(data)
    }
  }

  function handleChange(e) {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  async function saveCampaign() {
    setSaving(true)

    const { error } = await supabase
      .from('campaigns')
      .update({
        name: editForm.name,
        client_name: editForm.client_name,
        status: editForm.status,
        campaign_type: editForm.campaign_type,
        daily_limit: editForm.daily_limit,
        objective: editForm.objective,
        daily_targets: editForm.daily_targets,
        notes: editForm.notes,
        icp_roles: editForm.icp_roles,
        target_industries: editForm.target_industries,
        avoid_list: editForm.avoid_list,
        message_sequence: editForm.message_sequence,
        reply_frameworks: editForm.reply_frameworks,
        booking_process: editForm.booking_process,
        escalation_process: editForm.escalation_process,
        daily_checklist: editForm.daily_checklist,
        resources: editForm.resources,
        connection_rate: editForm.connection_rate,
        reply_rate: editForm.reply_rate,
        meetings_booked: editForm.meetings_booked,
      })
      .eq('id', id)

    setSaving(false)

    if (error) {
      alert('Error saving campaign: ' + error.message)
      return
    }

    setCampaign(editForm)
    setEditing(false)
  }

  function cancelEdit() {
    setEditForm(campaign)
    setEditing(false)
  }

  async function deleteCampaign() {
    if (!confirm('Delete this campaign?')) return
    await supabase.from('campaigns').delete().eq('id', id)
    navigate('/')
  }

  if (!campaign || !editForm) {
    return <p style={{ color: '#94a3b8' }}>Loading campaign workspace...</p>
  }

  const current = editing ? editForm : campaign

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

  const inputStyle = {
    width: '100%',
    background: 'rgba(2, 6, 23, 0.75)',
    border: '1px solid rgba(148, 163, 184, 0.22)',
    borderRadius: '12px',
    padding: '0.85rem',
    color: '#fff',
    fontSize: '0.95rem',
    boxSizing: 'border-box',
  }

  function Empty({ text }) {
    return <div style={{ color: '#64748b', lineHeight: 1.7 }}>{text}</div>
  }

  function Field({ name, multiline = false, rows = 5 }) {
    if (!editing) {
      return current[name] ? <div style={textStyle}>{current[name]}</div> : <Empty text="No information added yet." />
    }

    if (multiline) {
      return (
        <textarea
          name={name}
          value={editForm[name] || ''}
          onChange={handleChange}
          rows={rows}
          style={inputStyle}
        />
      )
    }

    return (
      <input
        name={name}
        value={editForm[name] || ''}
        onChange={handleChange}
        style={inputStyle}
      />
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <button onClick={() => navigate('/')} style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(148, 163, 184, 0.16)', color: '#cbd5e1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 0.9rem', borderRadius: '12px', fontWeight: 700 }}>
          <ArrowLeft size={18} /> Back
        </button>

        <div style={{ flex: 1 }}>
          {editing ? (
            <input name="name" value={editForm.name || ''} onChange={handleChange} style={{ ...inputStyle, fontSize: '1.4rem', fontWeight: 900 }} />
          ) : (
            <h1 style={{ color: '#fff', margin: 0, fontSize: '2rem', letterSpacing: '-0.04em' }}>{campaign.name}</h1>
          )}

          {editing ? (
            <input name="client_name" value={editForm.client_name || ''} onChange={handleChange} style={{ ...inputStyle, marginTop: '0.6rem' }} />
          ) : (
            <p style={{ color: '#94a3b8', marginTop: '0.35rem' }}>{campaign.client_name} • Campaign Workspace</p>
          )}
        </div>

        {editing ? (
          <>
            <button onClick={cancelEdit} style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(148, 163, 184, 0.16)', color: '#cbd5e1', padding: '0.65rem 1rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}>
              <X size={16} /> Cancel
            </button>

            <button onClick={saveCampaign} disabled={saving} style={{ background: '#4D89FF', border: '1px solid rgba(77, 137, 255, 0.45)', color: '#fff', padding: '0.65rem 1rem', borderRadius: '12px', cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 900 }}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save'}
            </button>
          </>
        ) : (
          <button onClick={() => setEditing(true)} style={{ background: 'rgba(77, 137, 255, 0.16)', border: '1px solid rgba(77, 137, 255, 0.35)', color: '#fff', padding: '0.65rem 1rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 900 }}>
            <Pencil size={16} /> Edit
          </button>
        )}

        <button onClick={deleteCampaign} style={{ background: 'rgba(127, 29, 29, 0.24)', border: '1px solid rgba(248, 113, 113, 0.25)', color: '#fca5a5', padding: '0.65rem 1rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}>
          <Trash2 size={16} /> Delete
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={boxStyle}>
          <div style={labelStyle}>Client</div>
          {editing ? <input name="client_name" value={editForm.client_name || ''} onChange={handleChange} style={inputStyle} /> : <div style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{campaign.client_name || 'Not set'}</div>}
        </div>

        <div style={boxStyle}>
          <div style={labelStyle}>Status</div>
          {editing ? (
            <select name="status" value={editForm.status || 'Active'} onChange={handleChange} style={inputStyle}>
              <option>Active</option>
              <option>Inactive</option>
              <option>Churned</option>
              <option>Paused</option>
              <option>Completed</option>
            </select>
          ) : (
            <div style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{campaign.status || 'Active'}</div>
          )}
        </div>

        <div style={boxStyle}>
          <div style={labelStyle}>Campaign Type</div>
          {editing ? (
            <select name="campaign_type" value={editForm.campaign_type || 'Manual'} onChange={handleChange} style={inputStyle}>
              <option>Manual</option>
              <option>Automated</option>
              <option>Hybrid</option>
            </select>
          ) : (
            <div style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{campaign.campaign_type || 'Manual'}</div>
          )}
        </div>

        <div style={boxStyle}>
          <div style={labelStyle}>Daily Limit</div>
          {editing ? <input name="daily_limit" value={editForm.daily_limit || ''} onChange={handleChange} style={inputStyle} /> : <div style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{campaign.daily_limit || '0'} connections</div>}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {tabs.map((tab) => {
          const active = activeTab === tab.key
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', padding: '0.65rem 1rem', borderRadius: '999px', border: active ? '1px solid rgba(77, 137, 255, 0.45)' : '1px solid rgba(148, 163, 184, 0.14)', cursor: 'pointer', background: active ? 'rgba(77, 137, 255, 0.16)' : 'rgba(15, 23, 42, 0.72)', color: active ? '#fff' : '#94a3b8', fontWeight: active ? 900 : 700 }}>
              {tab.icon}
              {tab.label}
            </button>
          )
        })}
      </div>

      <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} style={{ ...boxStyle, textAlign: 'left' }}>
        {activeTab === 'overview' && (
          <div>
            <div style={labelStyle}>Objective</div>
            <Field name="objective" multiline />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Daily Targets</div>
            <Field name="daily_targets" multiline />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Notes</div>
            <Field name="notes" multiline rows={4} />
          </div>
        )}

        {activeTab === 'icp' && (
          <div>
            <div style={labelStyle}>ICP Roles</div>
            <Field name="icp_roles" multiline />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Target Industries</div>
            <Field name="target_industries" multiline />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Avoid List</div>
            <Field name="avoid_list" multiline rows={4} />
          </div>
        )}

        {activeTab === 'messaging' && (
          <div>
            <div style={labelStyle}>Message Sequence</div>
            <Field name="message_sequence" multiline rows={10} />
          </div>
        )}

        {activeTab === 'replies' && (
          <div>
            <div style={labelStyle}>Reply Frameworks</div>
            <Field name="reply_frameworks" multiline rows={6} />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Booking Process</div>
            <Field name="booking_process" multiline />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Escalation Process</div>
            <Field name="escalation_process" multiline />
          </div>
        )}

        {activeTab === 'tasks' && (
          <div>
            <div style={labelStyle}>Daily Checklist</div>
            <Field name="daily_checklist" multiline />

            <div style={{ height: 1, background: 'rgba(148, 163, 184, 0.12)', margin: '1.5rem 0' }} />

            <div style={labelStyle}>Resources</div>
            <Field name="resources" multiline />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {[
              { label: 'Connection Rate', name: 'connection_rate' },
              { label: 'Reply Rate', name: 'reply_rate' },
              { label: 'Meetings Booked', name: 'meetings_booked' },
            ].map((stat) => (
              <div key={stat.name} style={{ background: 'rgba(2, 6, 23, 0.8)', border: '1px solid rgba(148, 163, 184, 0.12)', borderRadius: '16px', padding: '1.25rem', textAlign: 'center' }}>
                {editing ? (
                  <input name={stat.name} value={editForm[stat.name] || ''} onChange={handleChange} style={{ ...inputStyle, textAlign: 'center' }} />
                ) : (
                  <div style={{ color: '#4D89FF', fontSize: '1.9rem', fontWeight: 900 }}>{campaign[stat.name] || (stat.name === 'meetings_booked' ? '0' : '0%')}</div>
                )}
                <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.35rem', fontWeight: 700 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}