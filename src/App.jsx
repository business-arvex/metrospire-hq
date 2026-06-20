import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import CampaignDetail from './pages/CampaignDetail'
import NewCampaign from './pages/NewCampaign'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Sidebar />

        <main className="app-main">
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