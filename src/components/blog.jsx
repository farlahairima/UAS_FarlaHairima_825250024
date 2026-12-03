import React, { useState } from 'react';
import './blog.css';

function Blog({ variant = 'home' }) {
  // Data Home 1
  const smallBlogs = [
    {
      id: 1,
      category: 'UNCATEGORIZED',
      title: 'Explorer yacht unveils exciting itinerary...',
      image: '/images/Blog_2.jpg',
    },
    {
      id: 2,
      category: 'UNCATEGORIZED',
      title: 'Enjoy the view of the shore from a yacht...',
      image: '/images/Blog_1.jpg',
    },
    {
      id: 3,
      category: 'Uncategorized',
      title: 'Bahamas announce new yacht charter tax...',
      image: '/images/Blog_4.jpg',
      theme: 'green',
    },
    {
      id: 4,
      category: 'Uncategorized',
      title: 'Superyacht set to join the charter fleet...',
      image: '/images/Blog_3.jpg',
      theme: 'green',
    },
  ];

  // Data Home Two
  const allBlogsHomeTwo = [
    {
      id: 1,
      author: 'tripzap',
      title: 'Enjoy the view of the shore from a yacht...',
      image: '/images/Blog_1.jpg',
    },
    {
      id: 2,
      author: 'tripzap',
      title: "Deserts in Canada: Arizona's Arid, Artistic Desert Oasis",
      image: '/images/Blog_2.jpg',
    },
    {
      id: 3,
      author: 'tripzap',
      title: "Jungles In Australia: Vermont's Rugged, Retro Ski Mountain",
      image: '/images/Blog_3.jpg',
    },
    {
      id: 4,
      author: 'tripzap',
      title: 'Top Gorgeous Yachts In The History Of The Boat Sailing',
      image: '/images/blogs2.jpg',
    },
    {
      id: 5,
      author: 'tripzap',
      title: 'Bahamas announce new yacht charter tax...',
      image: '/images/Blog_4.jpg',
    },
    {
      id: 6,
      author: 'tripzap',
      title: 'Superyacht set to join the charter fleet...',
      image: '/images/Blog_3.jpg',
    },
    {
      id: 7,
      author: 'tripzap',
      title: 'Explorer yacht unveils exciting itinerary...',
      image: '/images/Blog_2.jpg',
    },
    {
      id: 8,
      author: 'tripzap',
      title: 'Best Mediterranean Sailing Routes for Summer',
      image: '/images/Blog_4.jpg',
    },
    {
      id: 9,
      author: 'tripzap',
      title: 'How to Plan Your First Luxury Yacht Charter',
      image: '/images/blog-thumb1-1.png',
    },
  ];

  // shuffle 3 artikel
  const getRandomThree = () => {
    const shuffled = [...allBlogsHomeTwo].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
  };

  const [randomBlogs, setRandomBlogs] = useState(getRandomThree);

  // tampilan home twoo
  if (variant === 'home-two') {
    return (
      <section className="blog-two-section" id="blog">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="blog-two-top-bar">
                <div className="blog-two-header text-start">
                  <div className="blog-two-subtitle">
                    <span>Latest Blog</span>
                    <span className="subtitle-line"></span>
                  </div>
                  <h2 className="blog-two-title">Recent blog &amp; articles</h2>
                </div>

                <div className="blog-two-nav">
                  <button
                    type="button"
                    className="blog-nav-btn"
                    onClick={() => setRandomBlogs(getRandomThree())}
                    title="Sebelumnya"
                  >
                    <i className="bi bi-chevron-left"></i>
                  </button>
                  <button
                    type="button"
                    className="blog-nav-btn"
                    onClick={() => setRandomBlogs(getRandomThree())}
                    title="Artikel Acak Lainnya"
                  >
                    <i className="bi bi-chevron-right"></i>
                  </button>
                </div>
              </div>

              <div className="row g-4">
                {randomBlogs.map((item) => (
                  <div className="col-lg-4 col-md-6" key={item.id}>
                    <div className="blog-two-card">
                      <div className="blog-two-img-wrapper">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blog-two-img"
                        />
                      </div>

                      <div className="blog-two-body">
                        <span className="blog-two-author">{item.author}</span>
                        <h4 className="blog-two-card-title">{item.title}</h4>
                        <a href="#blog-detail" className="blog-two-readmore">
                          Read More <i className="bi bi-arrow-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // tampilan Home
  return (
    <section className="blog-section" id="blog">
      <div className="container">
        
        {/* header n title */}
        <div className="blog-header text-center">
          <div className="blog-subtitle">
            <span className="blog-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="blog-script">Blogs & News</span>
            <span className="blog-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="blog-title">Our Latest News Feed</h2>
        </div>

        {/* blog grid */}
        <div className="row g-4">
          
          {/* big card di kiri */}
          <div className="col-lg-6">
            <div className="blog-card main-blog-card">
              <div className="blog-img-wrapper">
                <img src="/images/blog-thumb1-1.png" alt="Featured Blog" className="blog-img" />
                
                <div className="main-blog-overlay">
                  <span className="main-blog-category">Boat Trip</span>
                  <h3 className="main-blog-title">
                    Top Gorgeous Yachts In The History Of The Boat Sailing
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* small card di kanan */}
          <div className="col-lg-6">
            <div className="row g-4">
              {smallBlogs.map((item) => (
                <div className="col-md-6 col-6" key={item.id}>
                  <div className={`blog-card small-blog-card theme-${item.theme}`}>
                    
                    {/* image container dengan badge n overlay hover */}
                    <div className="blog-img-wrapper">
                      <img src={item.image} alt={item.title} className="blog-img" />
                      
                      {/* layer overlay transparan waktu hover */}
                      <div className="hover-img-overlay"></div>

                      {/* badge tripzap */}
                      <span className="hover-badge">tripzap</span>
                    </div>

                    {/* blog deta */}
                    <div className="blog-info">
                      <span className="blog-category">{item.category}</span>
                      <h4 className="small-blog-title">{item.title}</h4>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Blog;