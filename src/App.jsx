import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Navbar from './Navbar'
import Homepage from './Components/Homepage'
import LoginPage from './Components/LoginPage'
import Dashboard from './Components/Dashboard'
import Actions from './Components/Actions'
import Logout from './Components/Logout'
import PostLogout from './Components/PostLogout'
import Settings from './Components/Settings'
import ProtectedRoute from './ProtectedRoute'

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* <Route path="*" element={<Navbar />} /> */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Homepage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/actions" element={<Actions />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="/logout" element={<Logout />} />
        <Route path="/post-logout" element={<PostLogout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
