import React from 'react';
import './destinations.css';

function Destinations() {
  const destinationList = [
    { id: 1, name: 'Switzerland', image: '/images/desti1-1.png', classGrid: 'dest-large' },
    { id: 2, name: 'United Kingdom', image: '/images/desti4-1.png', classGrid: 'dest-tall' },
    { id: 3, name: 'Bangladesh', image: '/images/desti6-2.png', classGrid: 'dest-small' },
    { id: 4, name: 'Thailand', image: '/images/desti2.png', classGrid: 'dest-small' },
    { id: 5, name: 'Singapore', image: '/images/desti3.png', classGrid: 'dest-small' },
    { id: 6, name: 'Dubai Desert', image: '/images/desti5.png', classGrid: 'dest-small' },
    { id: 7, name: 'Middle East', image: '/images/desti7.png', classGrid: 'dest-tall' },
  ];

  return (
    <section className="destinations-section" id="destinations">
      <div className="container">
        
        {/* header */}
        <div className="destinations-header text-center">
          <div className="destinations-subtitle">
            <span className="destinations-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="destinations-script">Places To Go</span>
            <span className="destinations-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="destinations-title">The Perfect Destinations</h2>
        </div>

        {/* destination gallery grid */}
        <div className="destinations-grid">
          
          {/* yg di kolom kiri */}
          <div className="grid-col-left">
            <div className={`destination-card ${destinationList[0].classGrid}`}>
              <img src={destinationList[0].image} alt={destinationList[0].name} />
              <div className="card-overlay">
                <h3>{destinationList[0].name}</h3>
              </div>
            </div>
            
            <div className="bottom-row-left">
              <div className={`destination-card ${destinationList[3].classGrid}`}>
                <img src={destinationList[3].image} alt={destinationList[3].name} />
                <div className="card-overlay">
                  <h3>{destinationList[3].name}</h3>
                </div>
              </div>
              <div className={`destination-card ${destinationList[4].classGrid}`}>
                <img src={destinationList[4].image} alt={destinationList[4].name} />
                <div className="card-overlay">
                  <h3>{destinationList[4].name}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* di tengah */}
          <div className="grid-col-middle">
            <div className={`destination-card ${destinationList[1].classGrid}`}>
              <img src={destinationList[1].image} alt={destinationList[1].name} />
              <div className="card-overlay">
                <h3>{destinationList[1].name}</h3>
              </div>
            </div>
            <div className={`destination-card ${destinationList[5].classGrid}`}>
              <img src={destinationList[5].image} alt={destinationList[5].name} />
              <div className="card-overlay">
                <h3>{destinationList[5].name}</h3>
              </div>
            </div>
          </div>

          {/* kanan */}
          <div className="grid-col-right">
            <div className={`destination-card ${destinationList[2].classGrid}`}>
              <img src={destinationList[2].image} alt={destinationList[2].name} />
              <div className="card-overlay">
                <h3>{destinationList[2].name}</h3>
              </div>
            </div>
            <div className={`destination-card ${destinationList[6].classGrid}`}>
              <img src={destinationList[6].image} alt={destinationList[6].name} />
              <div className="card-overlay">
                <h3>{destinationList[6].name}</h3>
              </div>
            </div>
          </div>

        </div>

        {/* button all destinations */}
        <div className="text-center mt-5">
          <a href="#all-destinations" className="all-destinations-btn">
            All Destinations
          </a>
        </div>

      </div>
    </section>
  );
}

export default Destinations;