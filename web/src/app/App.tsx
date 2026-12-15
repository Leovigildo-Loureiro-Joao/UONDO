import { MotionConfig } from 'motion/react'
import { BrowserRouter } from 'react-router-dom'
import { RoutesSystem } from './routes'
import { AuthProvider } from '@/features/auth/context/AuthContext'
import { ScrollToTop } from './components/ScrollToTop'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <AuthProvider>
          <RoutesSystem />
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
