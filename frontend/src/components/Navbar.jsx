import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <img
            src="https://placehold.co/40x40/003580/ffffff?text=TNH"
            alt="TNH Hotel"
            style={{ width: '40px', height: '40px', marginRight: '10px', borderRadius: '4px' }}
          />
          TNH Hotel
        </Link>
        <div className="nav-menu">
          <Link to="/" className="nav-link">Trang chủ</Link>
          {user ? (
            <>
              <Link to="/my-bookings" className="nav-link">Đặt phòng của tôi</Link>
              {user.role === 'admin' && (
                <>
                  <Link to="/admin/rooms" className="nav-link">Quản lý phòng</Link>
                  <Link to="/admin/bookings" className="nav-link">Quản lý đặt phòng</Link>
                </>
              )}
              <span className="nav-user">Xin chào, {user.name}</span>
              <button onClick={handleLogout} className="nav-link btn-logout">Đăng xuất</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Đăng nhập</Link>
              <Link to="/register" className="nav-link">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
