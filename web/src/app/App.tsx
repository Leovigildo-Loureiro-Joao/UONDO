import { MotionConfig } from 'motion/react'
import { BrowserRouter } from 'react-router-dom'
import { RoutesSystem } from './routes'

function App() {
  return (
    <MotionConfig reducedMotion="user">
        <RoutesSystem/>
    </MotionConfig>
  )
}

export default App
