import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Users, TrendingUp, Calendar, ChevronRight } from 'lucide-react'

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => { fetchCampaigns() }, [])

  async function fetchCampaigns() {
    const { data, error } = await supabase.from('campaigns').select('*').order('created_at', { ascending: false })
    if (!error) setCampaigns(data || [])
    setLoading(false)
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: '700', margin: 0 }}>Outreach Command Center</h1>
        <p style={{ color: '#666', marginTop: '0.25rem' }}>Manage campaigns, SOPs, analytics, and execution workflows.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Active Campaigns', value: campaigns.length, icon: <Users size={20} color="#0A66C2" /> },
          { label: 'Total Campaigns', value: campaigns.length, icon: <TrendingUp size={20} color="#10b981" /> },
          { label: 'Last Updated', value: 'Today', icon: <Calendar size={20} color="#f59e0b" /> },
        ].map((stat, i) => (
          <div key={i} style={{ background: '#1a1a1a', border: '1px solid #222', borderRadius: '12px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ color: '#888', fontSize: '0.85rem' }}>{stat.label}</span>
              {stat.icon}
            </div>
            <div style={{ color: '#fff', fontSize: '1.5rem', fontWeight: '700' }}>{stat.value}</div>
          </div>
        ))}
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid #222', borderRadius: '12px', padding: '1.5rem' }}>
        <h2 style={{ color: '#fff', marginTop: 0, marginBottom: '1rem', fontSize: '1.1rem' }}>Your Campaigns</h2>
        {loading ? (
          <p style={{ color: '#666' }}>Loading...</p>
        ) : campaigns.length === 0 ? (
          <p style={{ color: '#666' }}>No campaigns yet. Click New Campaign to get started!</p>
        ) : (
          campaigns.map(campaign => (
            <div key={campaign.id} onClick={() => navigate(`/campaign/${campaign.id}`)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderRadius: '8px', border: '1px solid #2a2a2a', marginBottom: '0.75rem', cursor: 'pointer' }}
              onMouseEnter={e => e.currentTarget.style.background = '#222'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <div>
                <div style={{ color: '#fff', fontWeight: '600' }}>{campaign.name}</div>
                <div style={{ color: '#666', fontSize: '0.8rem' }}>{campaign.client_name} • {campaign.status}</div>
              </div>
              <ChevronRight size={18} color="#666" />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
