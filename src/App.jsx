import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingList from './pages/LandingList'
import LandingPage from './pages/LandingPage'
import NotFound from './pages/NotFound'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<LandingList />} />
          <Route path="/landing/:id" element={<LandingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  )
}

export default App
