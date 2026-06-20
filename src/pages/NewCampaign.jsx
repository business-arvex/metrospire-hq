import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'

const inputStyle = {
  width: '100%',
  background: 'rgba(2, 6, 23, 0.75)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  borderRadius: '12px',
  padding: '0.85rem',
  color: '#fff',
  fontSize: '0.95rem',
  boxSizing: 'border-box'
}

const labelStyle = {
  color: '#94a3b8',
  fontSize: '0.78rem',
  marginBottom: '0.45rem',
  display: 'block',
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '0.07em'
}

const sectionStyle = {
  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.92))',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  borderRadius: '18px',
  padding: '1.5rem',
  marginBottom: '1rem',
  boxShadow: '0 24px 80px rgba(0, 0, 0, 0.22)'
}

function TextInput({ label, name, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={labelStyle}>{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={inputStyle}
      />
    </div>
  )
}

function TextArea({ label, name, value, onChange, placeholder, rows = 4 }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={labelStyle}>{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
        style={inputStyle}
      />
    </div>
  )
}

export default function NewCampaign() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    client_name: '',
    status: 'Active',
    daily_limit: '20',
    campaign_type: 'Manual',
    objective: '',
    sending_account: '',
    daily_targets: '',
    icp_roles: '',
    target_industries: '',
    avoid_list: '',
    message_sequence: '',
    reply_frameworks: '',
    booking_process: '',
    escalation_process: '',
    daily_checklist: '',
    resources: '',
    notes: '',
    connection_rate: '',
    reply_rate: '',
    meetings_booked: ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function handleSubmit() {
    if (!form.name || !form.client_name) {
      return alert('Campaign name and client name are required.')
    }

    setLoading(true)

    const sop = `CAMPAIGN: ${form.name}
CLIENT: ${form.client_name}
STATUS: ${form.status}
CAMPAIGN TYPE: ${form.campaign_type}
SENDING ACCOUNT: ${form.sending_account}
DAILY LIMIT: ${form.daily_limit}

OBJECTIVE:
${form.objective}

DAILY TARGETS:
${form.daily_targets}

ICP ROLES:
${form.icp_roles}

TARGET INDUSTRIES:
${form.target_industries}

AVOID LIST:
${form.avoid_list}

MESSAGE SEQUENCE:
${form.message_sequence}

REPLY FRAMEWORKS:
${form.reply_frameworks}

BOOKING PROCESS:
${form.booking_process}

ESCALATION PROCESS:
${form.escalation_process}

DAILY CHECKLIST:
${form.daily_checklist}

RESOURCES:
${form.resources}

NOTES:
${form.notes}`

    const { data, error } = await supabase
      .from('campaigns')
      .insert([
        {
          name: form.name,
          client_name: form.client_name,
          status: form.status,
          daily_limit: form.daily_limit,
          campaign_type: form.campaign_type,
          objective: form.objective,
          sending_account: form.sending_account,
          daily_targets: form.daily_targets,
          icp_roles: form.icp_roles,
          target_industries: form.target_industries,
          avoid_list: form.avoid_list,
          message_sequence: form.message_sequence,
          reply_frameworks: form.reply_frameworks,
          booking_process: form.booking_process,
          escalation_process: form.escalation_process,
          daily_checklist: form.daily_checklist,
          resources: form.resources,
          notes: form.notes,
          sop,
          process: form.daily_checklist,
          connection_rate: form.connection_rate,
          reply_rate: form.reply_rate,
          meetings_booked: form.meetings_booked
        }
      ])
      .select()
      .single()

    setLoading(false)

    if (!error && data?.id) navigate(`/campaign/${data.id}`)
    else if (!error) navigate('/')
    else alert('Error saving campaign: ' + error.message)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ maxWidth: '900px', margin: '0 auto' }}
    >
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ color: '#fff', margin: 0, fontSize: '2rem', letterSpacing: '-0.04em' }}>
          New Campaign
        </h1>
        <p style={{ color: '#94a3b8', marginTop: '0.4rem' }}>
          Build a structured Metrospire campaign workspace from the start.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem' }}>Overview</h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <TextInput label="Campaign Name *" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Cargo Dynamics Outreach" />
          <TextInput label="Client Name *" name="client_name" value={form.client_name} onChange={handleChange} placeholder="e.g. Cargo Dynamics" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={labelStyle}>Status</label>
            <select name="status" value={form.status} onChange={handleChange} style={inputStyle}>
              <option>Active</option>
              <option>Inactive</option>
              <option>Churned</option>
              <option>Paused</option>
              <option>Completed</option>
            </select>
          </div>

          <div>
            <label style={labelStyle}>Campaign Type</label>
            <select name="campaign_type" value={form.campaign_type} onChange={handleChange} style={inputStyle}>
              <option>Manual</option>
              <option>Automated</option>
              <option>Hybrid</option>
            </select>
          </div>

          <TextInput label="Daily Limit" name="daily_limit" value={form.daily_limit} onChange={handleChange} placeholder="20" />
        </div>

        <TextInput label="Sending Account" name="sending_account" value={form.sending_account} onChange={handleChange} placeholder="e.g. Brendan Barber" />
        <TextArea label="Objective" name="objective" value={form.objective} onChange={handleChange} placeholder="What is this campaign trying to accomplish?" />
        <TextArea label="Daily Targets" name="daily_targets" value={form.daily_targets} onChange={handleChange} placeholder="e.g. Monday–Thursday: 50 messages/day. Friday: 15–25 messages/day." />
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem' }}>ICP</h3>

        <TextArea label="ICP Roles" name="icp_roles" value={form.icp_roles} onChange={handleChange} placeholder="e.g. Founder, CEO, Owner, Logistics Manager, Supply Chain Manager" />
        <TextArea label="Target Industries" name="target_industries" value={form.target_industries} onChange={handleChange} placeholder="e.g. Furniture brands, home goods, manufacturers, ecommerce brands" />
        <TextArea label="Avoid List" name="avoid_list" value={form.avoid_list} onChange={handleChange} placeholder="e.g. Avoid perishable foods" rows={3} />
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem' }}>Messaging</h3>

        <TextArea label="Message Sequence" name="message_sequence" value={form.message_sequence} onChange={handleChange} placeholder="Paste initial message and follow-ups here." rows={8} />
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem' }}>Replies & Booking</h3>

        <TextArea label="Reply Frameworks" name="reply_frameworks" value={form.reply_frameworks} onChange={handleChange} placeholder="How should we respond to interested leads, objections, or info-first replies?" rows={6} />
        <TextArea label="Booking Process" name="booking_process" value={form.booking_process} onChange={handleChange} placeholder="How do we book calls? What link or process should be followed?" />
        <TextArea label="Escalation Process" name="escalation_process" value={form.escalation_process} onChange={handleChange} placeholder="Who should be notified for technical questions or special cases?" />
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem' }}>Operations</h3>

        <TextArea label="Daily Checklist" name="daily_checklist" value={form.daily_checklist} onChange={handleChange} placeholder="e.g. Send messages, use open profiles, reply to leads, collect emails, notify client." />
        <TextArea label="Resources" name="resources" value={form.resources} onChange={handleChange} placeholder="Links, docs, GPTs, Calendly, Slack channels, forms, etc." />
        <TextArea label="Notes" name="notes" value={form.notes} onChange={handleChange} placeholder="Extra campaign rules or reminders." rows={3} />
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem' }}>Analytics Baseline</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <TextInput label="Connection Rate" name="connection_rate" value={form.connection_rate} onChange={handleChange} placeholder="e.g. 42%" />
          <TextInput label="Reply Rate" name="reply_rate" value={form.reply_rate} onChange={handleChange} placeholder="e.g. 18%" />
          <TextInput label="Meetings Booked" name="meetings_booked" value={form.meetings_booked} onChange={handleChange} placeholder="e.g. 5" />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: '100%',
          padding: '1rem',
          background: loading
            ? 'rgba(148, 163, 184, 0.24)'
            : 'linear-gradient(135deg, #4D89FF, rgba(77, 137, 255, 0.72))',
          color: '#fff',
          border: '1px solid rgba(77, 137, 255, 0.4)',
          borderRadius: '14px',
          fontSize: '1rem',
          fontWeight: 900,
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 18px 45px rgba(77, 137, 255, 0.22)',
          marginBottom: '2rem'
        }}
      >
        {loading ? 'Creating Campaign...' : 'Create Campaign Workspace'}
      </button>
    </motion.div>
  )
}