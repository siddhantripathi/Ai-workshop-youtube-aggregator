import { useState } from 'react'
import WelcomePage from './components/WelcomePage'
import AppPage from './components/AppPage'

export default function App() {
  const [page, setPage] = useState('welcome')

  return page === 'welcome'
    ? <WelcomePage onGetStarted={() => setPage('app')} />
    : <AppPage onBack={() => setPage('welcome')} />
}
