import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { SelectionProvider } from './context/SelectionContext'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Eligibility } from './pages/Eligibility'
import { Results } from './pages/Results'
import { Compare } from './pages/Compare'

function Layout() {
  const location = useLocation()
  const key = location.pathname

  return (
    <div className="app-shell relative min-h-screen text-ink-900">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="no-print absolute -left-40 top-0 h-[520px] w-[520px] animate-float rounded-full bg-gradient-to-br from-teal-300/35 via-cyan-200/20 to-transparent blur-3xl" />
        <div className="no-print absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tl from-indigo-400/20 via-violet-200/15 to-transparent blur-3xl" />
        <div className="no-print absolute left-1/2 top-24 h-64 w-[min(90vw,720px)] -translate-x-1/2 rounded-full bg-hero-glow opacity-90 blur-2xl" />
      </div>
      <Navbar />
      <main key={key} className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/results" element={<Results />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <SelectionProvider>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </SelectionProvider>
    </LanguageProvider>
  )
}
