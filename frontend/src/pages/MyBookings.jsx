import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import '../styles/Bookings.css'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    fetchBookings()
  }, [user, navigate])

  const fetchBookings = async () => {
    try {
      const res = await axios.get('/api/bookings/mybookings')
      setBookings(res.data)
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
      fetchBookings()
    } catch (err) {
      alert(err.response?.data?.message || 'Hủy đặt phòng thất bại')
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
      <h1>Lịch sử đặt phòng của tôi</h1>

      {loading ? (
        <div className="loading">Đang tải...</div>
      ) : bookings.length === 0 ? (
        <div className="empty-state">Bạn chưa có đặt phòng nào</div>
      ) : (
        <div className="bookings-list">
          {bookings.map(booking => (
            <div key={booking.id} className="booking-card card">
              <div className="booking-room-info">
                <img 
                  src={booking.Room?.image} 
                  alt={`Phòng ${booking.Room?.roomNumber}`}
                  className="booking-room-image"
                />
                <div className="booking-room-details">
                  <h3>Phòng {booking.Room?.roomNumber}</h3>
                  <p className="room-type">
                    {booking.Room?.type === 'single' && 'Phòng đơn'}
                    {booking.Room?.type === 'double' && 'Phòng đôi'}
                    {booking.Room?.type === 'suite' && 'Phòng suite'}
                    {booking.Room?.type === 'family' && 'Phòng gia đình'}
                  </p>
                  <p className="room-desc">{booking.Room?.description}</p>
                </div>
                <span className={`booking-status ${getStatusClass(booking.status)}`}>
                  {getStatusText(booking.status)}
                </span>
              </div>
              <div className="booking-details">
                <div className="booking-detail">
                  <span className="label">Ngày đến:</span>
                  <span>{new Date(booking.checkInDate).toLocaleString('vi-VN')}</span>
                </div>
                <div className="booking-detail">
                  <span className="label">Ngày đi:</span>
                  <span>{new Date(booking.checkOutDate).toLocaleString('vi-VN')}</span>
                </div>
                <div className="booking-detail">
                  <span className="label">Phương thức thanh toán:</span>
                  <span>
                    {booking.paymentMethod === 'visa' && 'VISA'}
                    {booking.paymentMethod === 'mastercard' && 'MasterCard'}
                    {booking.paymentMethod === 'momo' && 'MoMo'}
                    {booking.paymentMethod === 'zalo' && 'ZaloPay'}
                    {booking.paymentMethod === 'cash' && 'Tiền mặt'}
                    {!booking.paymentMethod && '—'}
                  </span>
                </div>
                <div className="booking-detail">
                  <span className="label">Tổng tiền:</span>
                  <span className="price">{booking.totalPrice?.toLocaleString('vi-VN')} VNĐ</span>
                </div>
              </div>
              {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                <button
                  className="btn btn-danger"
                  onClick={() => handleCancelBooking(booking.id)}
                >
                  Hủy đặt phòng
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyBookings
