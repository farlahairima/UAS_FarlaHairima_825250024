import React from 'react';
import './videoSection.css';

function VideoSection() {
  const stats = [
    { id: 1, number: '914K +', label: 'Yachts to See' },
    { id: 2, number: '124K +', label: 'Charter Destination' },
    { id: 3, number: '75K +', label: 'Year in Business' },
    { id: 4, number: '85K +', label: 'Yachts Sold' },
  ];

  return (
    <section className="video-stats-section">
      <div className="video-banner">
        <div className="video-overlay">
          <div className="play-btn-wrapper">
            <div className="dashed-circle-rotate"></div>
            <button type="button" className="play-button">
              Play
            </button>
          </div>
        </div>
      </div>

      {/* stats counter lower area */}
      <div className="stats-bar">
        <div className="container">
          <div className="row g-0 text-center">
            {stats.map((stat) => (
              <div className="col-lg-3 col-md-6 col-6 stat-col" key={stat.id}>
                <div className="stat-item">
                  <h2 className="stat-number">{stat.number}</h2>
                  <p className="stat-label">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VideoSection;