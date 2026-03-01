import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import KickCounter from './pages/KickCounter'
import Diary from './pages/Diary'
import Letters from './pages/Letters'
import Timeline from './pages/Timeline'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/kick" element={<KickCounter />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/letters" element={<Letters />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
