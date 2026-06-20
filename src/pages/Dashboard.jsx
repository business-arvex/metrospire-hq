import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Plus, Search, ArrowUpRight, Radio, Users, Activity, PhoneCall, Pencil, Save, X, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingPriority, setEditingPriority] = useState(false)
  const [priorities, setPriorities] = useState(() => {
    const saved = localStorage.getItem('campaignPriorities')
    return saved
      ? JSON.parse(saved)
      : [{ campaign: '', goal: '' }]
  })

  const navigate = useNavigate()

  useEffect(() => {
    fetchCampaigns()
  }, [])

  async function fetchCampaigns() {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setCampaigns(data || [])
    setLoading(false)
  }

  function updatePriority(index, field, value) {
    setPriorities((items) =>
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    )
  }

  function addPriority() {
    setPriorities((items) => [...items, { campaign: '', goal: '' }])
  }

  function removePriority(index) {
    setPriorities((items) => items.filter((_, itemIndex) => itemIndex !== index))
  }

  function savePriorities() {
    const cleanedPriorities = priorities.filter((item) => item.campaign || item.goal)

    localStorage.setItem('campaignPriorities', JSON.stringify(cleanedPriorities))
    setPriorities(cleanedPriorities.length ? cleanedPriorities : [{ campaign: '', goal: '' }])
    setEditingPriority(false)
  }

  const activeCampaigns = campaigns.filter((campaign) => (campaign.status || 'Active') === 'Active')
  const inactiveCampaigns = campaigns.filter((campaign) => campaign.status === 'Inactive')
  const churnedCampaigns = campaigns.filter((campaign) => campaign.status === 'Churned')

  const searchableCampaigns = campaigns.filter((campaign) => {
    const searchText = `${campaign.name || ''} ${campaign.client_name || ''} ${campaign.status || ''}`.toLowerCase()
    return searchText.includes(search.toLowerCase())
  })

  const searchedActiveCampaigns = searchableCampaigns.filter((campaign) => (campaign.status || 'Active') === 'Active')
  const searchedInactiveCampaigns = searchableCampaigns.filter((campaign) => campaign.status === 'Inactive')
  const searchedChurnedCampaigns = searchableCampaigns.filter((campaign) => campaign.status === 'Churned')

  const totalDailyLimit = activeCampaigns.reduce((sum, campaign) => {
    return sum + Number(campaign.daily_limit || 0)
  }, 0)

  const totalBookedCalls = campaigns.reduce((sum, campaign) => {
    return sum + Number(campaign.meetings_booked || 0)
  }, 0)

  const panelStyle = {
    background: 'rgba(3, 7, 18, 0.78)',
    border: '1px solid rgba(148, 163, 184, 0.13)',
    borderRadius: '22px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
  }

  const tableColumns = '1.45fr 1fr 0.75fr 0.65fr 0.75fr 24px'

  function getStatusStyles(status) {
    if (status === 'Active') {
      return {
        color: '#22c55e',
        background: 'rgba(34, 197, 94, 0.11)',
        border: '1px solid rgba(34, 197, 94, 0.2)',
        dot: '#22c55e',
      }
    }

    if (status === 'Inactive') {
      return {
        color: '#94a3b8',
        background: 'rgba(148, 163, 184, 0.1)',
        border: '1px solid rgba(148, 163, 184, 0.18)',
        dot: '#94a3b8',
      }
    }

    if (status === 'Churned') {
      return {
        color: '#f87171',
        background: 'rgba(248, 113, 113, 0.1)',
        border: '1px solid rgba(248, 113, 113, 0.18)',
        dot: '#f87171',
      }
    }

    return {
      color: '#f59e0b',
      background: 'rgba(245, 158, 11, 0.11)',
      border: '1px solid rgba(245, 158, 11, 0.2)',
      dot: '#f59e0b',
    }
  }

  function CampaignRows({ items, muted = false, archived = false }) {
    if (items.length === 0) return null

    return (
      <div>
        {items.map((campaign, index) => {
          const status = campaign.status || 'Active'
          const statusStyle = getStatusStyles(status)

          return (
            <motion.div
              key={campaign.id}
              onClick={() => navigate(`/campaign/${campaign.id}`)}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.16 }}
              style={{
                display: 'grid',
                gridTemplateColumns: tableColumns,
                gap: '1rem',
                alignItems: 'center',
                padding: '1rem 1.25rem',
                cursor: 'pointer',
                borderBottom: '1px solid rgba(148, 163, 184, 0.085)',
                color: muted ? '#94a3b8' : '#d8e2f0',
                opacity: muted ? 0.82 : 1,
              }}
            >
              <div
                style={{
                  color: muted ? '#cbd5e1' : '#fff',
                  fontWeight: 900,
                  fontSize: '0.94rem',
                  letterSpacing: '-0.03em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {campaign.name}
              </div>

              <div style={{ color: muted ? '#94a3b8' : '#b3c2d8', fontSize: '0.85rem' }}>
                {campaign.client_name || 'No client'}
              </div>

              <span
                style={{
                  justifySelf: 'start',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: statusStyle.color,
                  background: statusStyle.background,
                  border: statusStyle.border,
                  padding: '0.35rem 0.6rem',
                  borderRadius: '999px',
                  fontSize: '0.73rem',
                  fontWeight: 900,
                }}
              >
                <span style={{ width: 7, height: 7, borderRadius: '999px', background: statusStyle.dot }} />
                {status}
              </span>

              <span style={{ color: muted ? '#94a3b8' : '#d8e2f0', fontSize: '0.84rem', fontWeight: 900 }}>
                {archived ? '—' : `${campaign.daily_limit || 0}/day`}
              </span>

              <span style={{ color: '#9db0c8', fontSize: '0.82rem', fontWeight: 800 }}>
                {archived ? '—' : index === 0 ? '5m ago' : '1h ago'}
              </span>

              <ArrowUpRight size={17} color="#8fa2bd" />
            </motion.div>
          )
        })}
      </div>
    )
  }

  function CampaignSection({ title, items, muted = false, archived = false }) {
    if (items.length === 0) return null

    return (
      <div style={{ marginTop: title === 'Active Campaigns' ? 0 : '1.5rem' }}>
        <div
          style={{
            padding: '1rem 1.25rem 0.75rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
            color: muted ? '#94a3b8' : '#fff',
            fontSize: '0.82rem',
            fontWeight: 950,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
          }}
        >
          {title}
        </div>

        <CampaignRows items={items} muted={muted} archived={archived} />
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem', marginBottom: '2rem' }}>
        <div>
          <div style={{ color: '#4D89FF', fontSize: '0.72rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.22em', marginBottom: '0.8rem' }}>
            METROSPIRE OS
          </div>

          <h1 style={{ color: '#fff', fontSize: '3.2rem', fontWeight: 950, margin: 0, letterSpacing: '-0.08em', lineHeight: 0.95 }}>
            Operations Overview
          </h1>

          <p style={{ color: '#b6c6dd', marginTop: '1rem', fontSize: '1rem', maxWidth: 720, lineHeight: 1.65 }}>
            {activeCampaigns.length} active campaign{activeCampaigns.length === 1 ? '' : 's'} running with {totalDailyLimit} outbound messages queued today. Everything is operating normally.
          </p>
        </div>

        <button
          onClick={() => navigate('/new-campaign')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            background: '#4D89FF',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#fff',
            padding: '0.9rem 1.1rem',
            borderRadius: '14px',
            fontWeight: 900,
            cursor: 'pointer',
            boxShadow: '0 14px 34px rgba(77, 137, 255, 0.18)',
          }}
        >
          <Plus size={18} />
          New Campaign
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.35rem', borderTop: '1px solid rgba(148, 163, 184, 0.13)', borderBottom: '1px solid rgba(148, 163, 184, 0.13)', padding: '1rem 0' }}>
        {[
          { label: 'Active Campaigns', value: activeCampaigns.length, icon: <Radio size={17} /> },
          { label: 'Daily Sends', value: totalDailyLimit, icon: <Activity size={17} /> },
          { label: 'Clients', value: campaigns.length, icon: <Users size={17} /> },
          { label: 'Booked Calls', value: totalBookedCalls, icon: <PhoneCall size={17} /> },
        ].map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.95rem 1rem', borderRadius: '16px', background: 'rgba(255, 255, 255, 0.045)', border: '1px solid rgba(255, 255, 255, 0.075)' }}>
            <div style={{ color: '#4D89FF', display: 'flex', width: 34, height: 34, borderRadius: '12px', alignItems: 'center', justifyContent: 'center', background: 'rgba(77, 137, 255, 0.1)', border: '1px solid rgba(77, 137, 255, 0.14)' }}>
              {item.icon}
            </div>

            <div>
              <div style={{ color: '#ffffff', fontSize: '1.75rem', fontWeight: 950, letterSpacing: '-0.06em', lineHeight: 1 }}>
                {item.value}
              </div>

              <div style={{ color: '#b8c7dd', fontSize: '0.76rem', fontWeight: 900, marginTop: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 0.75fr', gap: '1rem' }}>
        <div style={{ ...panelStyle, padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <h2 style={{ color: '#fff', margin: 0, fontSize: '1.25rem', fontWeight: 950, letterSpacing: '-0.04em' }}>
                Campaign Workspaces
              </h2>
              <p style={{ color: '#8fa2bd', margin: '0.35rem 0 0', fontSize: '0.88rem' }}>
                Live campaign operations and daily send capacity.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 280, background: 'rgba(2, 6, 23, 0.72)', border: '1px solid rgba(148, 163, 184, 0.13)', borderRadius: '14px', padding: '0.75rem 0.9rem' }}>
              <Search size={17} color="#8fa2bd" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search campaigns..."
                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: tableColumns, gap: '1rem', padding: '0.75rem 1.25rem', borderBottom: '1px solid rgba(148, 163, 184, 0.12)', color: '#8fa2bd', fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.13em' }}>
            <div>Campaign</div>
            <div>Client</div>
            <div>Status</div>
            <div>Daily</div>
            <div>Activity</div>
            <div />
          </div>

          {loading ? (
            <p style={{ color: '#8fa2bd' }}>Loading campaign workspaces...</p>
          ) : searchableCampaigns.length === 0 ? (
            <div style={{ border: '1px dashed rgba(148, 163, 184, 0.2)', borderRadius: '18px', padding: '2rem', textAlign: 'center', color: '#8fa2bd', marginTop: '1rem' }}>
              No campaigns found.
            </div>
          ) : (
            <>
              <CampaignSection title="Active Campaigns" items={searchedActiveCampaigns} />
              <CampaignSection title="Inactive Campaigns" items={searchedInactiveCampaigns} muted />
              <CampaignSection title="Churned Campaigns" items={searchedChurnedCampaigns} muted archived />
            </>
          )}
        </div>

        <div style={{ ...panelStyle, padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Activity size={17} color="#4D89FF" />
              <h2 style={{ color: '#fff', margin: 0, fontSize: '1.1rem', fontWeight: 950, letterSpacing: '-0.04em' }}>
                Campaign Priority
              </h2>
            </div>

            {editingPriority ? (
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button onClick={() => setEditingPriority(false)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                  <X size={16} />
                </button>
                <button onClick={savePriorities} style={{ background: 'transparent', border: 'none', color: '#4D89FF', cursor: 'pointer' }}>
                  <Save size={16} />
                </button>
              </div>
            ) : (
              <button onClick={() => setEditingPriority(true)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <Pencil size={16} />
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {priorities.map((item, index) => (
              <div key={index} style={{ display: 'grid', gridTemplateColumns: editingPriority ? '10px 1fr 24px' : '10px 1fr', gap: '0.75rem', alignItems: 'start' }}>
                <span style={{ width: 7, height: 7, borderRadius: 999, background: index === 0 ? '#4D89FF' : '#475569', marginTop: '0.45rem' }} />

                <div>
                  {editingPriority ? (
                    <>
                      <input
                        value={item.campaign}
                        onChange={(event) => updatePriority(index, 'campaign', event.target.value)}
                        placeholder="Campaign name"
                        style={{ width: '100%', background: 'rgba(2, 6, 23, 0.72)', border: '1px solid rgba(148, 163, 184, 0.13)', borderRadius: '10px', color: '#fff', padding: '0.55rem', marginBottom: '0.45rem' }}
                      />
                      <input
                        value={item.goal}
                        onChange={(event) => updatePriority(index, 'goal', event.target.value)}
                        placeholder="Lead goal"
                        style={{ width: '100%', background: 'rgba(2, 6, 23, 0.72)', border: '1px solid rgba(148, 163, 184, 0.13)', borderRadius: '10px', color: '#fff', padding: '0.55rem' }}
                      />
                    </>
                  ) : (
                    <>
                      <div style={{ color: '#f1f5f9', fontSize: '0.88rem', fontWeight: 850 }}>{item.campaign || 'Untitled Campaign'}</div>
                      <div style={{ color: '#8fa2bd', fontSize: '0.78rem', marginTop: '0.2rem', fontWeight: 700 }}>{item.goal || 'No lead goal set'}</div>
                    </>
                  )}
                </div>

                {editingPriority && (
                  <button onClick={() => removePriority(index)} style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', paddingTop: '0.35rem' }}>
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            ))}

            {editingPriority && (
              <button
                onClick={addPriority}
                style={{
                  marginTop: '0.25rem',
                  width: '100%',
                  background: 'rgba(77, 137, 255, 0.12)',
                  border: '1px dashed rgba(77, 137, 255, 0.35)',
                  color: '#dbeafe',
                  borderRadius: '12px',
                  padding: '0.7rem',
                  fontWeight: 900,
                  cursor: 'pointer',
                }}
              >
                + Add Campaign Priority
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}