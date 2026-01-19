import { Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { GameSelectPage } from './pages/GameSelectPage'
import { TopicSelectPage } from './pages/TopicSelectPage'
import { AnalyticsPage } from './pages/AnalyticsPage'

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<GameSelectPage />} />
        <Route path="/:gameSlug/:serverSlug" element={<TopicSelectPage />} />
        <Route path="/:gameSlug/:serverSlug/:topicSlug" element={<AnalyticsPage />} />
      </Routes>
    </AppLayout>
  )
}

export default App
