import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import '../styles/Admin.css'

const AdminBookings = () => {
  const [bookings, setBookings] = useState([])
  const [statistics, setStatistics] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    fetchData()
  }, [user, navigate])

  const fetchData = async () => {
    try {
      const [bookingsRes, statsRes] = await Promise.all([
        axios.get('/api/bookings'),
        axios.get('/api/bookings/statistics')
      ])
      setBookings(bookingsRes.data)
      setStatistics(statsRes.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Bạn có chắc muốn hủy đặt phòng này?')) return

    try {
      await axios.put(`/api/bookings/${bookingId}`)
      alert('Hủy đặt phòng thành công!')
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Hủy đặt phòng thất bại')
    }
  }

  const handleConfirmBooking = async (bookingId) => {
    if (!window.confirm('Bạn có chắc muốn xác nhận đặt phòng này?')) return

    try {
      await axios.put(`/api/bookings/${bookingId}/confirm`)
      alert('Xác nhận đặt phòng thành công!')
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Xác nhận đặt phòng thất bại')
    }
  }

  const handleCompleteBooking = async (bookingId) => {
    if (!window.confirm('Bạn có chắc muốn hoàn thành đặt phòng này?')) return

    try {
      await axios.put(`/api/bookings/${bookingId}/complete`)
      alert('Hoàn thành đặt phòng thành công!')
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Hoàn thành đặt phòng thất bại')
    }
  }

  const getStatusText = (status) => {
    const statusMap = {
      pending: 'Chờ xác nhận',
      confirmed: 'Đã xác nhận',
      cancelled: 'Đã hủy',
      completed: 'Hoàn thành'
    }
    return statusMap[status] || status
  }

  const getStatusClass = (status) => {
    const classMap = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      cancelled: 'status-cancelled',
      completed: 'status-completed'
    }
    return classMap[status] || ''
  }

  return (
    <div className="container">
      <h1>Quản lý đặt phòng</h1>

      {statistics && (
        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-number">{statistics.totalBookings}</div>
            <div className="stat-label">Tổng đơn đặt</div>
          </div>
          <div className="stat-card card">
            <div className="stat-number">{statistics.totalRevenue?.toLocaleString('vi-VN') || 0}</div>
            <div className="stat-label">Tổng doanh thu (VNĐ)</div>
          </div>
          <div className="stat-card card">
            <div className="stat-number">{statistics.pendingBookings}</div>
            <div className="stat-label">Chờ xác nhận</div>
          </div>
          <div className="stat-card card">
            <div className="stat-number">{statistics.confirmedBookings}</div>
            <div className="stat-label">Đã xác nhận</div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading">Đang tải...</div>
      ) : bookings.length === 0 ? (
        <div className="empty-state">Chưa có đặt phòng nào</div>
      ) : (
        <div className="bookings-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Khách hàng</th>
                <th>Phòng</th>
                <th>Ngày đến</th>
                <th>Ngày đi</th>
                <th>Tổng tiền</th>
                <th>Phương thức thanh toán</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.User?.name}</td>
                  <td>Phòng {booking.Room?.roomNumber}</td>
                  <td>{new Date(booking.checkInDate).toLocaleString('vi-VN')}</td>
                  <td>{new Date(booking.checkOutDate).toLocaleString('vi-VN')}</td>
                  <td>{booking.totalPrice?.toLocaleString('vi-VN')} VNĐ</td>
                  <td>
                    {booking.paymentMethod === 'visa' && 'VISA'}
                    {booking.paymentMethod === 'mastercard' && 'MasterCard'}
                    {booking.paymentMethod === 'momo' && 'MoMo'}
                    {booking.paymentMethod === 'zalo' && 'ZaloPay'}
                    {booking.paymentMethod === 'cash' && 'Tiền mặt'}
                    {!booking.paymentMethod && '—'}
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusClass(booking.status)}`}>
                      {getStatusText(booking.status)}
                    </span>
                  </td>
                  <td className="actions">
                    {booking.status === 'pending' && (
                      <button className="btn btn-small btn-success" onClick={() => handleConfirmBooking(booking.id)}>
                        Xác nhận
                      </button>
                    )}
                    {booking.status === 'confirmed' && (
                      <button className="btn btn-small btn-primary" onClick={() => handleCompleteBooking(booking.id)}>
                        Hoàn thành
                      </button>
                    )}
                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <button className="btn btn-small btn-danger" onClick={() => handleCancelBooking(booking.id)}>
                        Hủy
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminBookings
