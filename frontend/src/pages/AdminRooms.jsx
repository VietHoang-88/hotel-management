import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import '../styles/Admin.css'

const AdminRooms = () => {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingRoom, setEditingRoom] = useState(null)
  const [formData, setFormData] = useState({
    roomNumber: '',
    type: 'single',
    price: '',
    description: '',
    status: 'available',
    image: '',
    amenities: []
  })
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    fetchRooms()
  }, [user, navigate])

  const fetchRooms = async () => {
    try {
      const res = await axios.get('/api/rooms')
      setRooms(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingRoom) {
        await axios.put(`/api/rooms/${editingRoom.id}`, formData)
        alert('Cập nhật phòng thành công!')
      } else {
        await axios.post('/api/rooms', formData)
        alert('Tạo phòng thành công!')
      }
      setModalOpen(false)
      resetForm()
      fetchRooms()
    } catch (err) {
      alert(err.response?.data?.message || 'Thao tác thất bại')
    }
  }

  const handleEdit = (room) => {
    setEditingRoom(room)
    setFormData(room)
    setModalOpen(true)
  }

  const handleDelete = async (roomId) => {
    if (!window.confirm('Bạn có chắc muốn xóa phòng này?')) return

    try {
      await axios.delete(`/api/rooms/${roomId}`)
      alert('Xóa phòng thành công!')
      fetchRooms()
    } catch (err) {
      alert(err.response?.data?.message || 'Xóa phòng thất bại')
    }
  }

  const resetForm = () => {
    setFormData({
      roomNumber: '',
      type: 'single',
      price: '',
      description: '',
      status: 'available',
      image: '',
      amenities: []
    })
    setEditingRoom(null)
  }

  const openAddModal = () => {
    resetForm()
    setModalOpen(true)
  }

  return (
    <div className="container">
      <div className="admin-header">
        <h1>Quản lý phòng</h1>
        <button className="btn btn-primary" onClick={openAddModal}>
          + Thêm phòng mới
        </button>
      </div>

      {loading ? (
        <div className="loading">Đang tải...</div>
      ) : (
        <div className="rooms-table">
          <table>
            <thead>
              <tr>
                <th>Số phòng</th>
                <th>Loại</th>
                <th>Giá</th>
                <th>Trạng thái</th>
                <th>Mô tả</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(room => (
                <tr key={room.id}>
                  <td>{room.roomNumber}</td>
                  <td className="capitalize">{room.type}</td>
                  <td>{room.price.toLocaleString('vi-VN')} VNĐ</td>
                  <td>
                    <span className={`status-badge ${room.status}`}>
                      {room.status === 'available' ? 'Còn trống' : room.status === 'occupied' ? 'Đang sử dụng' : 'Đang bảo trì'}
                    </span>
                  </td>
                  <td>{room.description}</td>
                  <td className="actions">
                    <button className="btn btn-small btn-primary" onClick={() => handleEdit(room)}>
                      Sửa
                    </button>
                    <button className="btn btn-small btn-danger" onClick={() => handleDelete(room.id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingRoom ? 'Sửa phòng' : 'Thêm phòng mới'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Số phòng</label>
                <input
                  type="text"
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Loại phòng</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="single">Đơn</option>
                  <option value="double">Đôi</option>
                  <option value="suite">Suite</option>
                  <option value="family">Gia đình</option>
                </select>
              </div>
              <div className="form-group">
                <label>Giá (VNĐ)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Trạng thái</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="available">Còn trống</option>
                  <option value="occupied">Đang sử dụng</option>
                  <option value="maintenance">Đang bảo trì</option>
                </select>
              </div>
              <div className="form-group">
                <label>Tiện nghi</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '5px' }}>
                  {['WiFi', 'TV', 'Điều hòa', 'Mini bar', 'Tủ lạnh', 'Bồn tắm', 'Giường trẻ em'].map(amenity => (
                    <label key={amenity} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <input
                        type="checkbox"
                        checked={formData.amenities.includes(amenity)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData(prev => ({ ...prev, amenities: [...prev.amenities, amenity] }))
                          } else {
                            setFormData(prev => ({ ...prev, amenities: prev.amenities.filter(a => a !== amenity) }))
                          }
                        }}
                      />
                      {amenity}
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Mô tả</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>URL ảnh phòng</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="Nhập đường dẫn ảnh..."
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn" onClick={() => setModalOpen(false)}>Hủy</button>
                <button type="submit" className="btn btn-primary">
                  {editingRoom ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminRooms
