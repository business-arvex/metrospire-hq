import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import CampaignDetail from './pages/CampaignDetail'
import NewCampaign from './pages/NewCampaign'
import './App.css'

function App() {
  return (
    <Router>
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'transparent'
      }}>
        <Sidebar />
        <main style={{
          flex: 1,
          padding: '2rem',
          overflowY: 'auto'
        }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/campaign/:id" element={<CampaignDetail />} />
            <Route path="/new-campaign" element={<NewCampaign />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
