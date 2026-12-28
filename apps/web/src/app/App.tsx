import { Route, Routes, useLocation } from 'react-router'
import './App.css'
import FooterNav from './layouts/FooterNav'

function App() {
  const path = useLocation()
  const notLogin = path.pathname.includes("login") || path.pathname.includes("register")

  return (
    <div>
      <Routes>
        <Route path={notLogin ? '*' : ''} element={<FooterNav />}></Route>
      </Routes>
    </div>
  )
}

export default App
