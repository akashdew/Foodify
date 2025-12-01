import React, { useEffect, useRef } from 'react'

export default function App() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Reservation submitted (demo)')
  }

  const headerRef = useRef(null)
  const sliderRef = useRef(null)

  useEffect(() => {
    // header shrink on scroll
    const onScroll = () => {
      const el = headerRef.current
      if (!el) return
      if (window.scrollY > 60) el.classList.add('scrolled')
      else el.classList.remove('scrolled')
    }
    window.addEventListener('scroll', onScroll)

    // reveal on scroll (simple IntersectionObserver)
    const reveals = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in-view')
      })
    }, { threshold: 0.12 })
    reveals.forEach(r => io.observe(r))

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    // auto-scroll testimonials
    const slider = sliderRef.current
    if (!slider) return
    let id
    const start = () => {
      id = setInterval(() => {
        if (!slider) return
        slider.scrollBy({ left: 340, behavior: 'smooth' })
        // loop back when at end
        if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
          setTimeout(() => { slider.scrollTo({ left: 0, behavior: 'smooth' }) }, 700)
        }
      }, 3200)
    }
    start()
    slider.addEventListener('mouseenter', () => clearInterval(id))
    slider.addEventListener('mouseleave', start)

    return () => clearInterval(id)
  }, [])

  return (
    <div>
      {/* Header / Navbar */}
      <header className="header" ref={headerRef}>
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-logo">
              <h2>🍛 GharKaKhana</h2>
            </div>

            <input type="checkbox" id="menu-toggle" className="menu-toggle" />
            <label htmlFor="menu-toggle" className="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </label>

            <ul className="nav-menu">
              <li className="nav-item"><a href="#home" className="nav-link">Home</a></li>
              <li className="nav-item"><a href="#menu" className="nav-link">Menu</a></li>
              <li className="nav-item"><a href="#testimonials" className="nav-link">Testimonials</a></li>
              <li className="nav-item"><a href="#reservation" className="nav-link">Reservation</a></li>
              <li className="nav-item"><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-overlay" />
        <div className="hero-content reveal">
          <h1 className="hero-title">स्वाद का सफर - Journey of Flavors</h1>
          <p className="hero-description">
            Experience the authentic taste of India with traditional recipes passed down through generations, crafted with aromatic spices and love
          </p>
          <a href="#reservation" className="cta-button">Book a Table</a>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">हमारा मेन्यू - Our Traditional Menu</h2>
            <p className="section-subtitle">Discover authentic Indian flavors from different regions</p>
          </div>

          <div className="menu-grid">
            <div className="menu-item">
              <div className="menu-image">
                <img src="https://www.indianhealthyrecipes.com/wp-content/uploads/2022/07/chicken-butter-masala-recipe.jpg" alt="Butter Chicken" loading="lazy" />
              </div>
              <div className="menu-content">
                <h3 className="menu-name">Butter Chicken</h3>
                <p className="menu-description">Tender chicken pieces in rich tomato and cream gravy with aromatic spices</p>
                <span className="menu-price">₹420</span>
              </div>
            </div>

            <div className="menu-item reveal">
              <div className="menu-image">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFhMhvj36RUsn3L5qscJT3ixIzDn_uzuHbO-f-JL0g2-jpUmrhQ_wb_097g9ehMK4k5FI&usqp=CAU" alt="Hyderabadi Biryani" loading="lazy" />
              </div>
              <div className="menu-content">
                <h3 className="menu-name">Hyderabadi Chicken Biryani</h3>
                <p className="menu-description">Aromatic basmati rice layered with spiced chicken, saffron, and fried onions</p>
                <span className="menu-price">₹480</span>
              </div>
            </div>

            <div className="menu-item reveal">
              <div className="menu-image">
                <img src="https://www.sharmispassions.com/wp-content/uploads/2012/05/dal-makhani7.jpg" alt="Dal Makhani" loading="lazy" />
              </div>
              <div className="menu-content">
                <h3 className="menu-name">Dal Makhani</h3>
                <p className="menu-description">Creamy black lentils slow-cooked with butter, tomatoes, and aromatic spices</p>
                <span className="menu-price">₹320</span>
              </div>
            </div>

            <div className="menu-item reveal">
              <div className="menu-image">
                <img src="https://static01.nyt.com/images/2024/05/16/multimedia/fs-tandoori-chicken-hmjq/fs-tandoori-chicken-hmjq-master768.jpg?quality=75&auto=webp" alt="Tandoori Chicken" loading="lazy" />
              </div>
              <div className="menu-content">
                <h3 className="menu-name">Tandoori Chicken</h3>
                <p className="menu-description">Marinated chicken roasted in traditional clay oven with yogurt and spices</p>
                <span className="menu-price">₹380</span>
              </div>
            </div>

            <div className="menu-item reveal">
              <div className="menu-image">
                <img src="https://www.cadburydessertscorner.com/hubfs/dc-website-2022/articles/soft-gulab-jamun-recipe-for-raksha-bandhan-from-dough-to-syrup-all-you-need-to-know/soft-gulab-jamun-recipe-for-raksha-bandhan-from-dough-to-syrup-all-you-need-to-know.webp" alt="Gulab Jamun" loading="lazy" />
              </div>
              <div className="menu-content">
                <h3 className="menu-name">Gulab Jamun</h3>
                <p className="menu-description">Golden fried milk dumplings soaked in cardamom-rose sugar syrup</p>
                <span className="menu-price">₹180</span>
              </div>
            </div>

            <div className="menu-item reveal">
              <div className="menu-image">
                <img src="https://carveyourcraving.com/wp-content/uploads/2021/10/paneer-tikka-in-oven-800x1200.jpg" alt="Paneer Tikka" loading="lazy" />
              </div>
              <div className="menu-content">
                <h3 className="menu-name">Paneer Tikka</h3>
                <p className="menu-description">Grilled cottage cheese cubes marinated in yogurt and Indian spices</p>
                <span className="menu-price">₹340</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Guests Say</h2>
            <p className="section-subtitle">Hear from our satisfied customers</p>
          </div>

          <div className="testimonials-slider">
            <div className="testimonial">
              <div className="testimonial-content">
                <p className="testimonial-text">"बहुत ही शानदार खाना! बिल्कुल घर जैसा स्वाद मिला। हर डिश में माँ के हाथ का प्यार लगा। जरूर आऊंगा दोबारा!"</p>
                <div className="testimonial-author">
                  <img src="https://i.pravatar.cc/80?img=12" alt="Rajesh Sharma" className="author-image" />
                  <div className="author-info">
                    <h4 className="author-name">Rajesh Sharma</h4>
                    <span className="author-role">Food Blogger</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="testimonial">
              <div className="testimonial-content">
                <p className="testimonial-text">"Perfect place for family dinner! The dal makhani and biryani reminded me of my grandmother's cooking. Authentic flavors and warm hospitality."</p>
                <div className="testimonial-author">
                  <img src="https://i.pravatar.cc/80?img=5" alt="Priya Singh" className="author-image" />
                  <div className="author-info">
                    <h4 className="author-name">Priya Singh</h4>
                    <span className="author-role">Regular Customer</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="testimonial">
              <div className="testimonial-content">
                <p className="testimonial-text">"एक दम असली घर का खाना! Butter chicken और नान का कॉम्बो लाजवाब था। Staff भी बहुत प्यार से serve करता है।"</p>
                <div className="testimonial-author">
                  <img src="https://i.pravatar.cc/80?img=15" alt="Amit Kumar" className="author-image" />
                  <div className="author-info">
                    <h4 className="author-name">Amit Kumar</h4>
                    <span className="author-role">Food Enthusiast</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="reservation" className="reservation">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Make a Reservation</h2>
            <p className="section-subtitle">Book your table for an unforgettable experience</p>
          </div>

          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input type="text" id="name" name="name" className="form-input" required />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input type="email" id="email" name="email" className="form-input" required />
              </div>

              <div className="form-group">
                <label htmlFor="date" className="form-label">Date</label>
                <input type="date" id="date" name="date" className="form-input" required />
              </div>

              <div className="form-group">
                <label htmlFor="time" className="form-label">Time</label>
                <input type="time" id="time" name="time" className="form-input" required />
              </div>

              <div className="form-group">
                <label htmlFor="guests" className="form-label">Number of Guests</label>
                <select id="guests" name="guests" className="form-input" required>
                  <option value="">Select guests</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="message" className="form-label">Special Requests (Optional)</label>
                <textarea id="message" name="message" className="form-input form-textarea" placeholder="Any special dietary requirements or requests..."></textarea>
              </div>
            </div>

            <button type="submit" className="submit-button">
              <i className="fas fa-calendar-alt"></i>
              Reserve Table
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-logo">🍛 GharKaKhana</h3>
              <p className="footer-description">घर जैसा खाना, दिल से बनाया गया। Authentic Indian home-style cooking with love and traditional recipes.</p>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">संपर्क जानकारी - Contact Info</h4>
              <p className="footer-text"><i className="fas fa-map-marker-alt"></i> 15/A, Rajouri Garden, New Delhi - 110027</p>
              <p className="footer-text"><i className="fas fa-phone"></i> +91 98765 43210</p>
              <p className="footer-text"><i className="fas fa-envelope"></i> hello@gharkakhana.in</p>
              <p className="footer-text"><i className="fas fa-clock"></i> Open: 11:00 AM - 11:00 PM (All Days)</p>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">हमें फॉलो करें - Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-whatsapp"></i></a>
                <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 GharKaKhana. All rights reserved. | प्यार से बनाया गया <i className="fas fa-heart"></i> खाना प्रेमियों के लिए</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
