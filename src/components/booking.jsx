import React, { useState } from 'react'
import { Dropdown } from 'react-bootstrap'
import './booking.css'

function Booking() {
  const [pickUpDate, setPickUpDate] = useState('')
  const [rentalDuration, setRentalDuration] = useState('Half Day (4 jam)')
  const [make, setMake] = useState('All Makes')

  const durationOptions = [
    'Half Day (4 jam)',
    'Full Day (8 jam)',
    'Sunset Cruise (3 jam)',
    'Overnight (2 hari)',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Booking Data:', { pickUpDate, rentalDuration, make })
  }

  return (
    <div className="booking-container">
      <div className="container">
        <div className="booking-card">
          <form onSubmit={handleSubmit} className="booking-form">
            
            {/* pickup date */}
            <div className="form-group">
              <label htmlFor="pickUpDate">Pick - Up Date:</label>
              <div className="datepicker-wrapper">
                <input
                  type="date"
                  id="pickUpDate"
                  value={pickUpDate}
                  onChange={(e) => setPickUpDate(e.target.value)}
                  className="custom-datepicker-input"
                  required
                />
              </div>
            </div>

            {/* rental duration (Bootstrap Dropdown pengganti Drop - Up Date) */}
            <div className="form-group">
              <label htmlFor="rentalDuration">Rental Duration</label>
              <Dropdown className="w-100 rental-duration-dropdown">
                <Dropdown.Toggle
                  id="rentalDuration"
                  variant="light"
                  className="w-100 text-start d-flex justify-content-between align-items-center custom-duration-toggle"
                >
                  <span>{rentalDuration}</span>
                </Dropdown.Toggle>

                <Dropdown.Menu className="w-100">
                  {durationOptions.map((option, index) => (
                    <Dropdown.Item
                      key={index}
                      active={rentalDuration === option}
                      onClick={() => setRentalDuration(option)}
                    >
                      {option}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </div>

            {/* select make */}
            <div className="form-group">
              <label htmlFor="make">Select Make</label>
              <select
                id="make"
                value={make}
                onChange={(e) => setMake(e.target.value)}
              >
                <option value="All Makes">All Makes</option>
                <option value="Boat">Boat</option>
                <option value="Ship">Ship</option>
                <option value="Boat Speed">Boat Speed</option>
              </select>
            </div>

            {/* search button */}
            <div className="form-group btn-container">
              <button type="submit" className="booking-btn">
                Search
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Booking