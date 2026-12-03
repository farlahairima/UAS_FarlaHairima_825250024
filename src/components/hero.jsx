import { Carousel } from 'react-bootstrap'
import './hero.css'

function Hero({ variant = 'home', onSelectHome }) {
  // tampilan Our Yachts (Breadcrumb Banner)
  if (variant === 'our-yachts') {
    return (
      <section
        id="our-yachts"
        className="breadcumb-area"
        style={{
          backgroundImage: "url('/images/breadcumb-bg1.jpg')"
        }}
      >
        <div className="breadcumb-overlay">
          <div className="container breadcumb-content text-center">
            <h1 className="breadcumb-title">Our Yachts</h1>
            <ul className="breadcumb-list">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectHome && onSelectHome('home')
                  }}
                >
                  Home
                </a>
              </li>
              <li className="breadcumb-sep">
                <i className="bi bi-chevron-right"></i>
              </li>
              <li className="active">Our Yachts</li>
            </ul>
          </div>
        </div>
      </section>
    )
  }

  // tampilan Popular Destinations (Breadcrumb Banner)
  if (variant === 'popular-destinations') {
    return (
      <section
        id="popular-destinations"
        className="breadcumb-area"
        style={{
          backgroundImage: "url('/images/breadcumb-bg1.jpg')"
        }}
      >
        <div className="breadcumb-overlay">
          <div className="container breadcumb-content text-center">
            <h1 className="breadcumb-title">Popular Destination</h1>
            <ul className="breadcumb-list">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectHome && onSelectHome('home')
                  }}
                >
                  Home
                </a>
              </li>
              <li className="breadcumb-sep">
                <i className="bi bi-chevron-right"></i>
              </li>
              <li className="active">Popular Destinations</li>
            </ul>
          </div>
        </div>
      </section>
    )
  }

  // tampilan Destinations Details (Breadcrumb Banner)
  if (variant === 'destination-details') {
    return (
      <section
        id="destination-details"
        className="breadcumb-area"
        style={{
          backgroundImage: "url('/images/breadcumb-bg1.jpg')"
        }}
      >
        <div className="breadcumb-overlay">
          <div className="container breadcumb-content text-center">
            <h1 className="breadcumb-title">Destinations Details</h1>
            <ul className="breadcumb-list">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectHome && onSelectHome('home')
                  }}
                >
                  Home
                </a>
              </li>
              <li className="breadcumb-sep">
                <i className="bi bi-chevron-right"></i>
              </li>
              <li className="active">Destinations Details</li>
            </ul>
          </div>
        </div>
      </section>
    )
  }

  // tampilan Blog Grid (Breadcrumb Banner)
  if (variant === 'blog-grid') {
    return (
      <section
        id="blog-grid"
        className="breadcumb-area"
        style={{
          backgroundImage: "url('/images/breadcumb-bg1.jpg')"
        }}
      >
        <div className="breadcumb-overlay">
          <div className="container breadcumb-content text-center">
            <h1 className="breadcumb-title">Our Blog</h1>
            <ul className="breadcumb-list">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectHome && onSelectHome('home')
                  }}
                >
                  Home
                </a>
              </li>
              <li className="breadcumb-sep">
                <i className="bi bi-chevron-right"></i>
              </li>
              <li className="active">Our Blog</li>
            </ul>
          </div>
        </div>
      </section>
    )
  }

  // tampilan Contact (Breadcrumb Banner)
  if (variant === 'contact') {
    return (
      <section
        id="contact-banner"
        className="breadcumb-area"
        style={{
          backgroundImage: "url('/images/breadcumb-bg1.jpg')"
        }}
      >
        <div className="breadcumb-overlay">
          <div className="container breadcumb-content text-center">
            <h1 className="breadcumb-title">Contact</h1>
            <ul className="breadcumb-list">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectHome && onSelectHome('home')
                  }}
                >
                  Home
                </a>
              </li>
              <li className="breadcumb-sep">
                <i className="bi bi-chevron-right"></i>
              </li>
              <li className="active">Contact</li>
            </ul>
          </div>
        </div>
      </section>
    )
  }

  // tampilan Home Two
  if (variant === 'home-two') {
    return (
      <Carousel
        id="home-two"
        className="hero-slider hero-two-slider"
        controls={true}
        indicators={false}
        interval={5000}
        pause={false}
      >
        {/* slide 1 home two */}
        <Carousel.Item>
          <div
            className="hero-slide"
            style={{
              backgroundImage: "url('/images/hero-bg1.jpg')"
            }}
          >
            <div className="hero-overlay hero-two-overlay">
              <div className="container hero-two-content">
                <h1 className="hero-two-title">
                  Boats and Yacht <br />
                  Rental
                </h1>

                <p className="hero-two-description">
                  Yachting is one of life's greatest pleasures! We help create <br className="d-none d-md-block" />
                  unforgettable yacht charters from start to finish.
                </p>

                <div className="hero-two-actions">
                  <a href="#about" className="hero-two-button">
                    Discover More
                  </a>
                  <a href="#video" className="hero-play-btn" aria-label="Play Video">
                    <span className="play-circle-inner">
                      <i className="bi bi-play-fill"></i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Carousel.Item>

        {/* slide 2 home two */}
        <Carousel.Item>
          <div
            className="hero-slide"
            style={{
              backgroundImage: "url('/images/hero-bg2.jpg')"
            }}
          >
            <div className="hero-overlay hero-two-overlay">
              <div className="container hero-two-content">
                <h1 className="hero-two-title">
                  Boats and Yacht <br />
                  Rental
                </h1>

                <p className="hero-two-description">
                  Yachting is one of life's greatest pleasures! We help create <br className="d-none d-md-block" />
                  unforgettable yacht charters from start to finish.
                </p>

                <div className="hero-two-actions">
                  <a href="#about" className="hero-two-button">
                    Discover More
                  </a>
                  <a href="#video" className="hero-play-btn" aria-label="Play Video">
                    <span className="play-circle-inner">
                      <i className="bi bi-play-fill"></i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    )
  }

  // tampilan Home
  return (
    <Carousel
      id="home"
      className="hero-slider"
      controls={true}
      indicators={false}
      interval={5000}
      pause={false}
    >
      {/* slide 1 */}
      <Carousel.Item>
        <div
          className="hero-slide"
          style={{
            backgroundImage: "url('/images/slider2.jpg')"
          }}
        >
          <div className="hero-overlay">
            <div className="container hero-content">
              <h1 className="hero-title-cursive">
                Boats and Yacht Rentals
              </h1>

              <p className="hero-description">
                Enjoy the perfect service and luxury
              </p>

              <a href="#about" className="hero-button">
                Discover More
              </a>
            </div>
          </div>
        </div>
      </Carousel.Item>

      {/* slide 2 */}
      <Carousel.Item>
        <div
          className="hero-slide"
          style={{
            backgroundImage: "url('/images/slider1.jpg')"
          }}
        >
          <div className="hero-overlay">
            <div className="container hero-content">
              <h1 className="hero-title-cursive">
                Our Premier Boats
              </h1>

              <p className="hero-description">
                Enjoy the perfect service and luxury
              </p>

              <a href="#about" className="hero-button">
                Discover More
              </a>
            </div>
          </div>
        </div>
      </Carousel.Item>
    </Carousel>
  )
}

export default Hero