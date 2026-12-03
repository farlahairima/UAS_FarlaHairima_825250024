import React from 'react';
import './team.css';

function Team() {
  const teamMembers = [
    {
      id: 1,
      name: 'James Estrada',
      role: 'Captain',
      image: '/images/team-thumb1.png',
    },
    {
      id: 2,
      name: 'Albert Keys',
      role: 'Second Captain',
      image: '/images/team-thumb2.png',
    },
    {
      id: 3,
      name: 'Anthony Allen',
      role: 'Skipper',
      image: '/images/team-thumb3.png',
    },
    {
      id: 4,
      name: 'Micah Click',
      role: 'Skipper',
      image: '/images/team-thumb4.png',
    },
  ];

  return (
    <section className="team-section" id="team">
      <div className="container">
        
        {/* header, subtitle n title */}
        <div className="team-header text-center">
          <div className="team-subtitle">
            <span className="team-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="team-script">Our Team</span>
            <span className="team-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="team-title">Meet Our Excellent Guides</h2>
        </div>

        {/* team cards n grid */}
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div className="col-lg-3 col-md-6" key={member.id}>
              <div className="team-card">
                
                <div className="team-img-wrapper">
                  <img src={member.image} alt={member.name} className="team-img" />
                  
                  <div className="team-overlay"></div>

                  <div className="social-share-wrapper">
                    <button type="button" className="share-btn">
                      <i className="bi bi-share-fill"></i>
                    </button>
                  </div>
                </div>

                {/* member details */}
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Team;