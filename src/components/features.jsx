import React from 'react';
import './features.css';

function Features() {
  const featureList = [
    {
      id: 1,
      title: 'Charter Guide',
      iconClass: 'bi bi-gear',
      desc: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.',
    },
    {
      id: 2,
      title: 'TV And Music',
      iconClass: 'bi bi-display',
      desc: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.',
    },
    {
      id: 3,
      title: 'Yacht Service',
      iconClass: 'bi bi-graph-up-arrow',
      desc: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.',
    },
    {
      id: 4,
      title: 'Free Wifi',
      iconClass: 'bi bi-wifi',
      desc: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.',
    },
    {
      id: 5,
      title: 'Event Planing',
      iconClass: 'bi bi-megaphone',
      desc: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.',
    },
    {
      id: 6,
      title: 'Unbiased global',
      iconClass: 'bi bi-globe',
      desc: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.',
    },
  ];

  return (
    <section className="features-section" id="features">
      <div className="container">
        
        {/* header section */}
        <div className="features-header text-center">
          <div className="features-subtitle">
            <span className="features-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="features-script">Basic Features</span>
            <span className="features-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="features-title">Our Way to Success</h2>
        </div>

        {/* grid cards */}
        <div className="row g-4">
          {featureList.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>
              <div className="feature-card">
                <div className="feature-icon">
                  <i className={item.iconClass}></i>
                </div>
                <h3 className="feature-card-title">{item.title}</h3>
                <p className="feature-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;