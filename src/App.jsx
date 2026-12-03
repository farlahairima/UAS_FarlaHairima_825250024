import { useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Booking from './components/booking'
import About from './components/about'
import AboutTwo from './components/abouttwo'
import Offer from './components/offer'
import Fleet from './components/fleet'
import Explore from './components/explore'
import Destinations from './components/destinations'
import VideoSection from './components/videoSection'
import Features from './components/features'
import Testimonials from './components/testimonials'
import WhyChooseUs from './components/whychooseus'
import Team from './components/team'
import Blog from './components/blog'
import Cta from './components/cta'
import Pricing from './components/pricing'
import Footer from './components/footer'
import ScrollUp from './components/scrollup'
import ChatWidget from './components/chatwidget'
import GoogleMaps from './components/GoogleMaps'
import Contact from './components/contact'
 
function App() {
  const [heroVariant, setHeroVariant] = useState('home')

  return (
    <>
      <Navbar onSelectHome={setHeroVariant} />
      <Hero variant={heroVariant} onSelectHome={setHeroVariant} />

      {heroVariant === 'our-yachts' ? (
        <Fleet variant="our-yachts" />
      ) : heroVariant === 'popular-destinations' ? (
        <Destinations />
      ) : heroVariant === 'destination-details' ? (
        <Fleet variant="home-two" />
      ) : heroVariant === 'blog-grid' ? (
        <>
          <Blog variant="home-two" />
          <Blog variant="home" />
        </>
      ) : heroVariant === 'contact' ? (
        <Contact />
      ) : heroVariant === 'home' ? (
        <>
          <Booking />
          <About />
          <Offer />
          <Fleet variant="home" />
          <Explore variant="home" />
          <Destinations />
          <VideoSection />
          <Features />
          <Testimonials variant="home" />
          <Team />
          <Blog variant="home" />
          <Cta />
          <GoogleMaps />
        </>
      ) : (
        <>
          <AboutTwo />
          <Destinations />
          <Testimonials variant="home-two" />
          <WhyChooseUs />
          <Fleet variant="home-two" />
          <Explore variant="home-two" />
          <Team />
          <Pricing />
          <Blog variant="home-two" />
          <GoogleMaps />
        </>
      )}

      <Footer />
      <ScrollUp />
      <ChatWidget />
    </>
  )
}

export default App