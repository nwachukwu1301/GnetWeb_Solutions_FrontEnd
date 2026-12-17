import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './styles/Home.css';
import Hero from './Hero';
import ads from './img/webadvert.jpg';
import ads2 from './img/open_img.jpg';

const Home = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = homeRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      title: "UI/UX Web Design",
      desc: "Bespoke, high-converting interfaces designed to capture attention immediately."
    },
    {
      title: "Web & Cloud Engineering",
      desc: "Fast, secure web applications and reliable cloud hosting built to scale."
    },
    {
      title: "Actionable Data Analytics",
      desc: "Clear user behavior insights that turn raw traffic into measurable ROI."
    }
  ];

  return (
    <div className="home-page" ref={homeRef}>
      
      <div className="banner">
        <Hero />
      </div>

      {/* Section 1: Welcome & Core Value Proposition */}
      <section className="sublayer">
        <div className="container welslide">
          <div className="write-up reveal">
            <span className="eyebrow">Welcome to Gnetweb Solutions</span>
            <h1>Digital Platforms Built to Move the Needle.</h1>

            <p className="lead-text">
              I’m glad you’re here. If you’re checking us out, chances are you want to stand out online, make sense of your business data, or build a platform that drives real revenue. You are in the right place.
            </p>

            <p>
              When I started Gnetweb Solutions, my goal wasn't to build a massive, bureaucratic tech agency that treats clients like support tickets. I wanted a tight, specialized team focused on three pillars: <strong>stunning website design</strong>, <strong>robust web development</strong>, and <strong>actionable data analytics</strong>.
            </p>

            <p>
              We are an innovative ICT firm empowering modern enterprises across Lagos and beyond to scale with user-centric web applications, reliable cloud hosting, and secure digital platforms.
            </p>

            <div className="welcome-actions">
              <Link to="/about" className="btn-primary">
                See More About Us &rarr;
              </Link>
              <a href="#training" className="btn-secondary">
                Explore Training
              </a>
            </div>
          </div>

          {/* Right Column: 3 Pillars Stack */}
          <div className="pillars-stack reveal">
            <div className="stack-header">
              <span className="status-dot"></span>
              <span>How We Help You Win</span>
            </div>
            {pillars.map((item, idx) => (
              <div key={idx} className="pillar-mini-card">
                <span className="pillar-num">0{idx + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Training, Portfolio & Promo Flip Card */}
      <section className="banner_2" id="training">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow">Academy & Featured Spotlight</span>
            <h2>Grow Your Business—Or Master the Craft</h2>
            <p>
              Whether you need a custom digital solution built for your enterprise or hands-on tech training for your team, we’ve got you covered.
            </p>
          </div>

          <div className="advert_section reveal">
            {/* Column 1: Training Card */}
            <div className="info-card training-card">
              <span className="card-badge">Flexible Learning</span>
              <h3>Book a Training Session</h3>
              <p>
                Master web design, full-stack development, or data analytics with practical, mentor-led sessions.
              </p>
              <ul className="training-perks">
                <li>Online & Physical (Lagos) options</li>
                <li>Flexible schedules tailored to you</li>
                <li>Real-world project portfolio</li>
              </ul>
              <Link to="/contact" className="card-cta">
                Reserve Your Seat &rarr;
              </Link>
            </div>

            {/* Column 2: Enterprise Solutions Card */}
            <div className="info-card portfolio-card">
              <span className="card-badge dark">Enterprise ICT</span>
              <h3>Web & Cloud Solutions</h3>
              <p>
                From high-converting corporate websites to secure cloud hosting and custom business portals.
              </p>
              <ul className="training-perks">
                <li>99.9% Uptime Cloud Hosting</li>
                <li>SEO & Mobile-First Architecture</li>
                <li>Ongoing Analytics & Support</li>
              </ul>
              <Link to="/projects" className="card-cta outline">
                View Recent Work &rarr;
              </Link>
            </div>

            {/* Column 3: Interactive 3D Promo Flip Card */}
            <div className="card-container" title="Hover to flip">
              <div className="card-flipper">
                <div className="card-side front">
                  <img src={ads} alt="Gnetweb Web Services Promotion" />
                  <span className="flip-hint">Hover to flip &#8635;</span>
                </div>
                <div className="card-side back">
                  <img src={ads2} alt="Gnetweb Training & Solutions" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
