import { useEffect, useState } from 'react'
import { Button } from 'antd'
import AdminTable from './components/admin/admin.table'
import LoginPage from './pages/login'
import { fetchAllUserAPI } from './service/api.service' // Thêm import này

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userId, setUserId] = useState(null)
  const [dataUser, setDataUser] = useState([])

  const loadUser = async () => {
    try {
      const res = await fetchAllUserAPI()
      console.log(">>check user data:", res) // Debug log
      if (res && res.data) {
        setDataUser(res.data)
      }
    } catch (error) {
      console.error("Error loading users:", error)
    }
  }

  // Kiểm tra localStorage khi component mount
  useEffect(() => {
    const savedUserId = localStorage.getItem('userId')
    const savedToken = localStorage.getItem('token')
    if (savedUserId && savedToken) {
      setUserId(savedUserId)
      setIsAuthenticated(true)
      loadUser() // Load user data khi đã authenticated
    }
  }, [])

  const handleLoggedIn = (loggedInUserId) => {
    setUserId(loggedInUserId)
    setIsAuthenticated(true)
    loadUser() // Load user data sau khi login
  }

  const handleLogout = () => {
    setUserId(null)
    setIsAuthenticated(false)
    setDataUser([]) // Clear user data
    localStorage.removeItem('userId')
    localStorage.removeItem('userRole')
    localStorage.removeItem('token') // Xóa token
  }

  if (!isAuthenticated) {
    return <LoginPage onLoggedIn={handleLoggedIn} />
  }

  return (
    <>
      <div>
        <Button onClick={handleLogout}>Đăng xuất</Button>
        <span style={{ marginLeft: 10 }}>Hello Admin: {userId}</span>
      </div>
      <AdminTable dataUser={dataUser} />
    </>
  )
}

export default App