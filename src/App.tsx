import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from '@/pages/Home'
import Stats from '@/pages/Stats'
import { BookOpen, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="max-w-[480px] mx-auto px-4 pt-6 pb-20">
          <header className="text-center mb-6">
            <h1 className="text-2xl font-bold text-[#2C2C2C] tracking-tight" style={{ fontFamily: '"Noto Serif SC", serif' }}>
              极简记账
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">打开就记，简单就好</p>
          </header>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-[#F0EBE4] z-50">
          <div className="max-w-[480px] mx-auto flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'flex-1 flex flex-col items-center py-2.5 gap-0.5 transition-colors duration-200',
                  isActive ? 'text-[#E8635A]' : 'text-gray-400'
                )
              }
            >
              <BookOpen size={20} />
              <span className="text-[10px] font-medium">记账</span>
            </NavLink>
            <NavLink
              to="/stats"
              className={({ isActive }) =>
                cn(
                  'flex-1 flex flex-col items-center py-2.5 gap-0.5 transition-colors duration-200',
                  isActive ? 'text-[#E8635A]' : 'text-gray-400'
                )
              }
            >
              <BarChart3 size={20} />
              <span className="text-[10px] font-medium">统计</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </Router>
  )
}
