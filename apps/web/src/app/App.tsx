import { Route, Routes, useLocation } from 'react-router'
import './App.css'
import FooterNav from './layouts/FooterNav'
import { ChatIcon, HomeIcon, OrdersIcon, PointsIcon, ProfileIcon } from './Icons'
import Header from '../components/Header/Header'

function App() {
  const path = useLocation()
  const isAuthPage = ['/login', '/register'].includes(path.pathname)

  const navItems = [
    { title: 'Inicio', to: '/', Icon: HomeIcon },
    { title: 'Pedidos', to: '/pedidos', Icon: OrdersIcon },
    { title: 'Chat', to: '/chat', Icon: ChatIcon },
    { title: 'Puntos', to: '/puntos', Icon: PointsIcon },
    { title: 'Perfil', to: '/perfil', Icon: ProfileIcon },
    // ...
  ]

  const actualPath = navItems.find(item => item.title.toLowerCase() == path.pathname.split('/')[1].toLowerCase())?.title

  return (
    <div>
      {!isAuthPage && <FooterNav navItems={navItems} actualPath={actualPath!} />}
      <main style={{ paddingTop: 30, paddingInline: 25 }}>
        {!isAuthPage && <Header />}
        <Routes>
        </Routes>
      </main>
    </div>
  )
}

export default App
