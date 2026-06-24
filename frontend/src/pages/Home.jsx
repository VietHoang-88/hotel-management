import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import '../styles/Home.css'

const Home = () => {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [roomsCount, setRoomsCount] = useState(1)
  const [bookingModal, setBookingModal] = useState(null);
  const [modalCheckIn, setModalCheckIn] = useState('');
  const [modalCheckOut, setModalCheckOut] = useState('');
  const [modalCheckInTime, setModalCheckInTime] = useState('14:00');
  const [modalCheckOutTime, setModalCheckOutTime] = useState('12:00');
  const [selectedPayment, setSelectedPayment] = useState('');
  // Bộ lọc
  const [filters, setFilters] = useState({
    types: [],
    priceRange: ['', ''],
    amenities: []
  })
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      const res = await axios.get('/api/rooms')
      // Sắp xếp phòng theo số phòng tăng dần
      const sortedRooms = res.data.sort((a, b) => a.roomNumber.localeCompare(b.roomNumber))
      setRooms(sortedRooms)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    // Hiện tại chỉ lọc theo từ khóa, sau này có thể mở rộng
  }

  const handleBookRoom = async (e) => {
    e.preventDefault()
    if (!user) {
      navigate('/login')
      return
    }
    
    if (!selectedPayment) {
      alert('Vui lòng chọn phương thức thanh toán!')
      return
    }

    try {
      const checkInDateTime = `${modalCheckIn}T${modalCheckInTime}`;
      const checkOutDateTime = `${modalCheckOut}T${modalCheckOutTime}`;
      
      await axios.post('/api/bookings', {
        roomId: bookingModal.id,
        checkInDate: checkInDateTime,
        checkOutDate: checkOutDateTime,
        paymentMethod: selectedPayment
      })
      alert('Đặt phòng thành công!')
      setBookingModal(null)
      setModalCheckIn('')
      setModalCheckOut('')
      setModalCheckInTime('14:00')
      setModalCheckOutTime('12:00')
      setSelectedPayment('')
      fetchRooms()
    } catch (err) {
      console.error('Lỗi đặt phòng:', err)
      alert(err.response?.data?.message || 'Đặt phòng thất bại')
    }
  }

  const toggleFilter = (type, value) => {
    setFilters(prev => {
      if (type === 'type') {
        const newTypes = prev.types.includes(value)
          ? prev.types.filter(t => t !== value)
          : [...prev.types, value]
        return { ...prev, types: newTypes }
      }
      if (type === 'amenity') {
        const newAmenities = prev.amenities.includes(value)
          ? prev.amenities.filter(a => a !== value)
          : [...prev.amenities, value]
        return { ...prev, amenities: newAmenities }
      }
      return prev
    })
  }

  const filteredRooms = rooms.filter(room => {
    // Lọc theo từ khóa
    const matchSearch = room.roomNumber.toLowerCase().includes(search.toLowerCase()) ||
      room.type.toLowerCase().includes(search.toLowerCase()) ||
      room.description.toLowerCase().includes(search.toLowerCase())

    // Lọc theo loại phòng (chuyển về lowercase để so sánh)
    const matchType = filters.types.length === 0 || filters.types.map(t => t.toLowerCase()).includes(room.type.toLowerCase())

    // Lọc theo giá
    const matchPrice = (!filters.priceRange[0] || room.price >= parseInt(filters.priceRange[0])) && (!filters.priceRange[1] || room.price <= parseInt(filters.priceRange[1]))

    // Lọc theo tiện ích
    const matchAmenities = filters.amenities.length === 0 || 
      (room.amenities && filters.amenities.some(amenity => 
        room.amenities.map(a => a.toLowerCase()).includes(amenity.toLowerCase())
      ))

    return matchSearch && matchType && matchPrice && matchAmenities
  })

  const roomTypes = ['single', 'double', 'suite', 'family']
  const roomTypesLabels = {
    single: 'Single',
    double: 'Double',
    suite: 'Suite',
    family: 'Family'
  }
  const amenities = ['WiFi', 'TV', 'Điều hòa', 'Mini bar', 'Tủ lạnh', 'Bồn tắm', 'Giường trẻ em'];

  // Dữ liệu tiện nghi khách sạn
  const hotelAmenities = [
    {
      title: 'Cực kỳ phù hợp cho kỳ lưu trú của bạn',
      icon: '•',
      items: [
        'WiFi miễn phí',
        'Phòng tắm riêng',
        'Bồn tắm',
        'TV màn hình phẳng',
        'Điều hòa không khí',
        'Phòng gia đình',
        'Cho phép mang theo vật nuôi',
        'Hồ bơi ngoài trời'
      ]
    },
    {
      title: 'Khu vực phòng khách',
      icon: '•',
      items: [
        'Ghế sofa',
        'Khu vực tiếp khách',
        'Bàn làm việc'
      ]
    },
    {
      title: 'Dịch vụ & Khoản phụ',
      icon: '•',
      items: [
        'Đặc tính nhà',
        'Dịch vụ lễ tân',
        'Có xuất hóa đơn',
        'Dịch vụ lau dọn',
        'Đọn phòng hàng ngày'
      ]
    },
    {
      title: 'Vật nuôi',
      icon: '•',
      items: [
        'Vật nuôi được phép theo yêu cầu của khách. Không tính thêm phí.'
      ]
    },
    {
      title: 'An ninh',
      icon: '•',
      items: [
        'Khu vực cho phép hút thuốc',
        'Điều hòa nhiệt độ',
        'Thang máy',
        'Bình chữa cháy',
        'Hệ thống CCTV'
      ]
    },
    {
      title: 'Tiện ích chung',
      icon: '•',
      items: [
        'Hồ bơi ngoài trời',
        'WiFi miễn phí',
        'Phòng gia đình',
        'Điều hòa nhiệt độ',
        'Thang máy',
        'Sân vườn'
      ]
    }
  ]

  return (
    <div className="container">
      <div className="content-with-filter">
        <aside className="filter-sidebar">
          <h3>Chọn lọc theo:</h3>
          
          <div className="filter-group">
            <h4>Tìm kiếm</h4>
            <input
              type="text"
              placeholder="Nhập từ khóa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <h4>Loại phòng</h4>
            {roomTypes.map(type => (
              <label key={type} className="filter-option">
                <input
                  type="checkbox"
                  checked={filters.types.includes(type)}
                  onChange={() => toggleFilter('type', type)}
                />
                <span>{roomTypesLabels[type]}</span>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Giá mỗi đêm</h4>
            <div className="price-range">
                <div className="price-input-group">
                  <label>Từ:</label>
                  <input
                    type="number"
                    placeholder="Nhập giá thấp nhất"
                    value={filters.priceRange[0]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: [e.target.value, prev.priceRange[1]]
                    }))}
                  />
                  <span className="currency">VNĐ</span>
                </div>
                <div className="price-input-group">
                  <label>Đến:</label>
                  <input
                    type="number"
                    placeholder="Nhập giá cao nhất"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: [prev.priceRange[0], e.target.value]
                    }))}
                  />
                  <span className="currency">VNĐ</span>
                </div>
              </div>
          </div>

          <div className="filter-group">
            <h4>Tiện ích</h4>
            {amenities.map(amenity => (
              <label key={amenity} className="filter-option">
                <input
                  type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleFilter('amenity', amenity)}
              />
              <span>{amenity}</span>
              </label>
            ))}
          </div>
        </aside>

        <main className="rooms-main">
          <h2>{filteredRooms.length} phòng tìm thấy</h2>
          {loading ? (
            <div className="loading">Đang tải...</div>
          ) : (
            <div className="rooms-grid">
              {filteredRooms.map(room => (
                <div key={room.id} className="room-card card">
                  <div className="room-image-container">
                    <div className="room-image-wrapper">
                      <img
                        src={room.image || 'https://placehold.co/400x300/003580/ffffff?text=Phong+khach+san'}
                        alt={`Phòng ${room.roomNumber}`}
                      />
                    </div>
                    <div className="room-content">
                      <div className="room-header">
                        <div className="room-title">
                          <h3>TNH Hotel - Phòng {room.roomNumber}</h3>
                          <p className="room-type">Loại {room.type.charAt(0).toUpperCase() + room.type.slice(1)}</p>
                        </div>
                        <div className="room-rating">
                          <div className="rating-score">8.1</div>
                          <div className="rating-label">Tuyệt vời</div>
                        </div>
                      </div>
                      <div className="room-description">
                        <p>{room.description}</p>
                      </div>
                      <div className="room-amenities">
                        {room.amenities && Array.isArray(room.amenities) && room.amenities.length > 0 && (
                        <>
                          {room.amenities.map((amenity, idx) => (
                            <span key={idx} className="amenity-tag">✓ {amenity}</span>
                          ))}
                        </>
                      )}
                      </div>
                      <div className="room-footer">
                        <div className="room-price-wrapper">
                          <p className="price-original">{(parseFloat(room.price) * 1.2).toLocaleString('vi-VN')} VNĐ</p>
                          <p className="price-now">{parseFloat(room.price).toLocaleString('vi-VN')} VNĐ</p>
                          <p className="price-note">
                      {room.type === 'single' 
                        ? '1 đêm, 1 người và trẻ em' 
                        : room.type === 'family' 
                          ? '1 đêm, 4-6 người' 
                          : '1 đêm, 2 người lớn'}
                    </p>
                        </div>
                        {room.status === 'available' && (
                        <button
                          className="btn btn-primary book-btn"
                          onClick={() => setBookingModal(room)}
                        >
                          Xem chỗ trống
                        </button>
                      )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Phần tiện nghi khách sạn */}
      <div className="hotel-amenities-section">
        <h2>Các tiện nghi của TNH Hotel</h2>
        <p>Tiện nghi tuyệt vời! Điểm đánh giá: 8,1</p>
        
        <h3>Các tiện nghi được ưa chuộng nhất</h3>
        <div className="popular-amenities">
          <span className="popular-amenity">Hồ bơi ngoài trời</span>
          <span className="popular-amenity">WiFi miễn phí</span>
          <span className="popular-amenity">Phòng gia đình</span>
          <span className="popular-amenity">Điều hòa nhiệt độ</span>
          <span className="popular-amenity">Thang máy</span>
          <span className="popular-amenity">Sân vườn</span>
          <span className="popular-amenity">Đọn phòng hàng ngày</span>
        </div>

        <div className="amenities-grid">
          {hotelAmenities.map((section, idx) => (
            <div key={idx} className="amenity-category">
              <h4>{section.icon} {section.title}</h4>
              <ul>
                {section.items.map((item, i) => (
                <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Phần Liên hệ & CSKH */}
      <div className="contact-section">
        <div className="contact-content">
          <div className="contact-info">
            <h2>🎧 Liên hệ & CSKH</h2>
            <p>Nếu bạn có bất kỳ câu hỏi nào, hãy liên hệ với chúng tôi!</p>
            
            {/* Social media icons */}
            <div className="social-icons">
              <a href="#" className="social-icon">
                <span className="social-text">Facebook</span>
              </a>
              <a href="#" className="social-icon">
                <span className="social-text">Instagram</span>
              </a>
              <a href="#" className="social-icon">
                <span className="social-text">Twitter</span>
              </a>
              <a href="#" className="social-icon">
                <span className="social-text">YouTube</span>
              </a>
            </div>

            <div className="contact-items">
              <div className="contact-item">
                <div>
                  <strong>Địa chỉ:</strong>
                  <p>Tân Lợi, Buôn Ma Thuột</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <strong>Điện thoại:</strong>
                  <p>1900 1234</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <strong>Email:</strong>
                  <p>cskh@tnhhotel.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <strong>Giờ làm việc:</strong>
                  <p>24/7 - Luôn sẵn sàng phục vụ bạn</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-map">
            <h3>Bản đồ</h3>
            <iframe
              width="100%"
              height="300"
              frameborder="0"
              scrolling="no"
              marginheight="0"
              marginwidth="0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=108.0461%2C12.6363%2C108.1461%2C12.7363&layer=mapnik&marker=12.6863%2C108.0961"
              style={{border: '1px solid #ddd', borderRadius: '8px'}}
            ></iframe>
            <br/>
            <small><a href="https://www.openstreetmap.org/?mlat=12.6863&mlon=108.0961#map=13/12.6863/108.0961">Xem bản đồ lớn hơn</a></small>
          </div>
        </div>
      </div>

      {bookingModal && (
        <div className="modal-overlay" onClick={() => setBookingModal(null)}>
          <div className="modal booking-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Đặt phòng {bookingModal.roomNumber}</h3>
            <p>Giá: {bookingModal.price.toLocaleString('vi-VN')} VNĐ/đêm</p>
            <form onSubmit={handleBookRoom}>
              <div className="form-group">
                <label>Ngày đến</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="date"
                    value={modalCheckIn}
                    onChange={(e) => setModalCheckIn(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    style={{ flex: 1 }}
                  />
                  <input
                    type="time"
                    value={modalCheckInTime}
                    onChange={(e) => setModalCheckInTime(e.target.value)}
                    required
                    style={{ flex: '0 0 120px' }}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Ngày đi</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="date"
                    value={modalCheckOut}
                    onChange={(e) => setModalCheckOut(e.target.value)}
                    min={modalCheckIn || new Date().toISOString().split('T')[0]}
                    required
                    style={{ flex: 1 }}
                  />
                  <input
                    type="time"
                    value={modalCheckOutTime}
                    onChange={(e) => setModalCheckOutTime(e.target.value)}
                    required
                    style={{ flex: '0 0 120px' }}
                  />
                </div>
              </div>

              {/* Phần chính sách đặt phòng */}
              <div className="booking-policies">
                <h4>Chính sách đặt phòng</h4>
                <div className="policy-item">
                  <span className="policy-icon">→</span>
                  <div className="policy-content">
                    <strong>Nhận phòng</strong>
                    <p>Thời gian linh hoạt (có thể điều chỉnh trong form đặt phòng)</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">→</span>
                  <div className="policy-content">
                    <strong>Trả phòng</strong>
                    <p>Thời gian linh hoạt (có thể điều chỉnh trong form đặt phòng)</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">ⓘ</span>
                  <div className="policy-content">
                    <strong>Hủy đặt phòng/ Trả trước</strong>
                    <p>Các chính sách hủy và thanh toán sẽ khác nhau tùy vào từng loại phòng. Vui lòng kiểm tra các điều kiện có thể được áp dụng cho mỗi lựa chọn của bạn.</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">👥</span>
                  <div className="policy-content">
                    <strong>Trẻ em và giường</strong>
                    <p>Phù hợp cho tất cả trẻ em. Trẻ em từ 18 tuổi trở lên sẽ được tính giá như người lớn tại chỗ nghỉ này.</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">👤</span>
                  <div className="policy-content">
                    <strong>Không giới hạn độ tuổi</strong>
                    <p>Không có yêu cầu về độ tuổi khi nhận phòng</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">—</span>
                  <div className="policy-content">
                    <strong>Các phương thức thanh toán được chấp nhận</strong>
                    <div className="payment-methods">
                      {selectedPayment && selectedPayment !== 'cash' && (
                        <div className="payment-method qr-code">
                          <div className="qr-container">
                            <img 
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`Thanh toan ${selectedPayment === 'visa' ? 'VISA' : selectedPayment === 'mastercard' ? 'MasterCard' : selectedPayment === 'momo' ? 'MoMo' : 'ZaloPay'} - phong ${bookingModal?.roomNumber} - ${bookingModal?.price?.toLocaleString('vi-VN')} VND`)}`} 
                              alt={`QR ${selectedPayment}`} 
                              className="qr-image"
                            />
                            <div className="qr-info">
                              <div className="qr-room">Phòng: {bookingModal?.roomNumber}</div>
                              <div className="qr-price">Số tiền: {bookingModal?.price?.toLocaleString('vi-VN')} VNĐ</div>
                              <div className="qr-method">Phương thức: {selectedPayment === 'visa' ? 'VISA' : selectedPayment === 'mastercard' ? 'MasterCard' : selectedPayment === 'momo' ? 'MoMo' : 'ZaloPay'}</div>
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="payment-method-cards">
                        <div 
                          className={`payment-card visa ${selectedPayment === 'visa' ? 'selected' : ''}`}
                          onClick={() => setSelectedPayment('visa')}
                        >
                          VISA
                        </div>
                        <div 
                          className={`payment-card mastercard ${selectedPayment === 'mastercard' ? 'selected' : ''}`}
                          onClick={() => setSelectedPayment('mastercard')}
                        >
                          MasterCard
                        </div>
                        <div 
                          className={`payment-card momo ${selectedPayment === 'momo' ? 'selected' : ''}`}
                          onClick={() => setSelectedPayment('momo')}
                        >
                          MoMo
                        </div>
                        <div 
                          className={`payment-card zalo ${selectedPayment === 'zalo' ? 'selected' : ''}`}
                          onClick={() => setSelectedPayment('zalo')}
                        >
                          ZaloPay
                        </div>
                        <div 
                          className={`payment-card cash ${selectedPayment === 'cash' ? 'selected' : ''}`}
                          onClick={() => setSelectedPayment('cash')}
                        >
                          Tiền mặt
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">🚫</span>
                  <div className="policy-content">
                    <strong>Hút thuốc</strong>
                    <p>Không cho phép hút thuốc</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">🚫</span>
                  <div className="policy-content">
                    <strong>Tiệc tùng</strong>
                    <p>Không cho phép tiệc tùng/sự kiện</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">☾</span>
                  <div className="policy-content">
                    <strong>Thời gian yên lặng</strong>
                    <p>Khách cần giữ yên lặng từ 22:00 đến 07:00</p>
                  </div>
                </div>
                <div className="policy-item">
                  <span className="policy-icon">🐾</span>
                  <div className="policy-content">
                    <strong>Vật nuôi</strong>
                    <p><span className="free-badge">MIỄN PHÍ!</span> Vật nuôi được phép theo yêu cầu của khách. Không tính thêm phí</p>
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn" onClick={() => setBookingModal(null)}>Hủy</button>
                <button type="submit" className="btn btn-primary">Xác nhận đặt</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
