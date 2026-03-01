import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: '홈', icon: '🏠' },
  { to: '/kick', label: '태동', icon: '👶' },
  { to: '/diary', label: '일지', icon: '📝' },
  { to: '/letters', label: '편지', icon: '💌' },
  { to: '/timeline', label: '타임라인', icon: '📅' },
  { to: '/settings', label: '설정', icon: '⚙️' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <main className="flex-1 max-w-md mx-auto w-full pb-20 px-4">
        {children}
      </main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-rose-100 shadow-lg">
        <div className="max-w-md mx-auto flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center py-2 text-xs transition-colors ${
                  isActive
                    ? 'text-rose-500 font-semibold'
                    : 'text-gray-400'
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
