import React from 'react';
import './whychooseus.css';

function WhyChooseUs() {
  const featuresList = [
    {
      id: 1,
      title: 'Skippered charter',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/icon-1.png',
    },
    {
      id: 2,
      title: 'Skippered charter',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/icon-2.png',
    },
    {
      id: 3,
      title: 'Super easy crud',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/icon-3.png',
    },
    {
      id: 4,
      title: "There's whole crud",
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/icon-4.png',
    },
    {
      id: 5,
      title: 'Cabin cruiser',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/Icon-5.png',
    },
    {
      id: 6,
      title: 'Skippered Charter',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/Icon-6.png',
    },
    {
      id: 7,
      title: 'Boat Sailing',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/Icon-7.png',
    },
    {
      id: 8,
      title: '5Star Hotels',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/Icon-8.png',
    },
    {
      id: 9,
      title: 'Event Planning',
      desc: 'Perfectly simple & easy to in our hour, when our ...',
      icon: '/images/Icon-9.png',
    },
  ];

  return (
    <section className="why-choose-section" id="why-choose-us">
      <div className="container">
        
        {/* header section */}
        <div className="why-choose-header text-center">
          <div className="why-choose-subtitle">
            <span className="why-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="why-script">What We Do</span>
            <span className="why-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="why-choose-title">Whay Choose US</h2>
        </div>

        {/* grid 9 kotak */}
        <div className="row g-4">
          {featuresList.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>
              <div className="why-choose-card">
                <div className="why-icon-outer">
                  <div className="why-icon-inner">
                    <img 
                      src={item.icon} 
                      alt={item.title} 
                      className="why-icon-img" 
                    />
                  </div>
                </div>

                {/* title n description */}
                <div className="why-card-content">
                  <h4 className="why-card-title">{item.title}</h4>
                  <p className="why-card-desc">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;