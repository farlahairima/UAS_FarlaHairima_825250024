import {
  Navbar as BootstrapNavbar,
  Nav,
  NavDropdown,
  Container
} from 'react-bootstrap'

import './navbar.css'

function Navbar({ onSelectHome }) {
  return (
    <BootstrapNavbar expand="lg" sticky="top" className="tripzap-navbar">
      <Container>
        {/* Logo */}
        <BootstrapNavbar.Brand 
          href="#home" 
          className="tripzap-logo"
          onClick={(e) => {
            e.preventDefault()
            onSelectHome && onSelectHome('home')
          }}
        >
          <img
            src="/images/logo-sticky.png"
            alt="TripZap Logo"
            className="logo-image"
          />
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="navbar-menu" />

        <BootstrapNavbar.Collapse id="navbar-menu">
          <Nav className="ms-auto tripzap-menu">

            {/* Home Dropdown */}
            <NavDropdown title="Home" id="home-dropdown">
              <NavDropdown.Item 
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  onSelectHome && onSelectHome('home')
                }}
              >
                Home
              </NavDropdown.Item>
              <NavDropdown.Item 
                href="#home-two"
                onClick={(e) => {
                  e.preventDefault()
                  onSelectHome && onSelectHome('home-two')
                }}
              >
                Home Two
              </NavDropdown.Item>
            </NavDropdown>

            {/* Yacht Rent Dropdown */}
            <NavDropdown title="Yesht Rent" id="yacht-dropdown">
              <NavDropdown.Item 
                href="#our-yachts"
                onClick={(e) => {
                  e.preventDefault()
                  onSelectHome && onSelectHome('our-yachts')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Our Yachts
              </NavDropdown.Item>
            </NavDropdown>

            {/* Destinations Dropdown */}
            <NavDropdown title="Destinations" id="destination-dropdown">
              <NavDropdown.Item
                href="#popular-destinations"
                onClick={(e) => {
                  e.preventDefault()
                  onSelectHome && onSelectHome('popular-destinations')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Popular Destinations
              </NavDropdown.Item>
              <NavDropdown.Item
                href="#destination-details"
                onClick={(e) => {
                  e.preventDefault()
                  onSelectHome && onSelectHome('destination-details')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Destinations Details
              </NavDropdown.Item>
            </NavDropdown>

            {/* Blog Dropdown */}
            <NavDropdown title="Blog" id="blog-dropdown">
              <NavDropdown.Item
                href="#blog-grid"
                onClick={(e) => {
                  e.preventDefault()
                  onSelectHome && onSelectHome('blog-grid')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Blog Grid
              </NavDropdown.Item>
            </NavDropdown>

            {/* Contact */}
            <Nav.Link
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onSelectHome && onSelectHome('contact')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              Contact
            </Nav.Link>

          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  )
}

export default Navbar