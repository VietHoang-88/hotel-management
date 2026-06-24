import { useState, useEffect } from 'react'
import '../styles/Deals.css'

const Deals = () => {
  const [deals, setDeals] = useState([])

  useEffect(() => {
    // Dữ liệu ưu đãi mẫu
    setDeals([
      {
        id: 1,
        title: 'Ưu đãi cho cuối tuần',
        description: 'Tiết kiệm cho chỗ nghỉ từ ngày 26 tháng 6 - ngày 28 tháng 6',
        hotels: [
          {
            id: 101,
            name: 'The Landmark Plus Grand Suite- Iconic City Views',
            location: 'TP. Hồ Chí Minh, Việt Nam',
            rating: 8.9,
            ratingText: 'Tuyệt vời',
            reviews: 21,
            originalPrice: '20,400,000',
            dealPrice: '2,856,000',
            nights: 2,
            badge: 'Ưu Đãi Mùa Du Lịch',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60'
          },
          {
            id: 102,
            name: 'The Sóng Sea View 5 Stars Tam Thang Vung Tau - Căn Hộ 5 Sao',
            location: 'Vũng Tàu, Việt Nam',
            rating: 8.1,
            ratingText: 'Rất tốt',
            reviews: 8,
            originalPrice: '14,250,000',
            dealPrice: '2,850,000',
            nights: 2,
            badge: 'Ưu Đãi Trong Thời Giời Cũ',
            image: 'https://images.unsplash.com/photo-1596323682257-878b28595073?w=800&auto=format&fit=crop&q=60'
          },
          {
            id: 103,
            name: 'The Gate Boutique Hotel Đà Lạt',
            location: 'Đà Lạt, Việt Nam',
            rating: 8.6,
            ratingText: 'Tuyệt vời',
            reviews: 30,
            originalPrice: '3,700,000',
            dealPrice: '1,424,500',
            nights: 2,
            badge: 'Ưu Đãi Mùa Du Lịch',
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc650?w=800&auto=format&fit=crop&q=60'
          },
          {
            id: 104,
            name: 'Dawncrest Apartment Pool For U in HCMC',
            location: 'TP. Hồ Chí Minh, Việt Nam',
            rating: 9.8,
            ratingText: 'Xuất sắc',
            reviews: 6,
            originalPrice: '5,700,000',
            dealPrice: '1,800,000',
            nights: 2,
            badge: 'Ưu Đãi Mùa Du Lịch',
            image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=60'
          }
        ]
      }
    ])
  }, [])

  return (
    <div className="deals-container">
      {deals.map(deal => (
        <div key={deal.id} className="deal-section">
          <h2 className="deal-title">{deal.title}</h2>
          <p className="deal-description">{deal.description}</p>
          <div className="hotels-grid">
            {deal.hotels.map(hotel => (
              <div key={hotel.id} className="hotel-card">
                <div className="hotel-image-wrapper">
                  <img src={hotel.image} alt={hotel.name} className="hotel-image" />
                  <button className="heart-btn">🤍</button>
                </div>
                <div className="hotel-info">
                  <div className="genius-badge">Genius</div>
                  <h3 className="hotel-name">{hotel.name}</h3>
                  <p className="hotel-location">{hotel.location}</p>
                  <div className="rating-section">
                    <div className="rating-badge">{hotel.rating}</div>
                    <div className="rating-text">
                      <span>{hotel.ratingText}</span>
                      <span>{hotel.reviews} đánh giá</span>
                    </div>
                  </div>
                  <div className="deal-badge">{hotel.badge}</div>
                  <div className="price-section">
                    <div className="nights-info">{hotel.nights} đêm</div>
                    <div className="prices">
                      <span className="original-price">VND {hotel.originalPrice}</span>
                      <span className="deal-price">VND {hotel.dealPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Deals
