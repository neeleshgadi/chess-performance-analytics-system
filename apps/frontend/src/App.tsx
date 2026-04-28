import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { GameAnalysis } from './pages/GameAnalysis'
import { ManualAnalysis } from './pages/ManualAnalysis'
import { Statistics } from './pages/Statistics'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/games" element={<GameAnalysis />} />
        <Route path="/games/:gameId" element={<GameAnalysis />} />
        <Route path="/analyze" element={<ManualAnalysis />} />
        <Route path="/stats" element={<Statistics />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
