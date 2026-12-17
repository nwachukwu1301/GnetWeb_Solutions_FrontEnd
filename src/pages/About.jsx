import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import teamImg from './img/team1.jpg';
import Hero from './Hero';
import './styles/About.css';

const About = () => {
  const [activeStep, setActiveStep] = useState(0);
  const pageRef = useRef(null);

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

    const animatedElements = pageRef.current.querySelectorAll('.reveal');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      number: "01",
      tag: "Art & Aesthetics",
      title: "Website Design (UI/UX)",
      description:
        "First impressions are everything online. We design clean, intuitive, bespoke interfaces that reflect your brand identity and guide visitors effortlessly toward booking a call or making a purchase.",
      highlight: "Bespoke User Journeys"
    },
    {
      number: "02",
      tag: "Core Engineering",
      title: "Web Development",
      description:
        "A beautiful design is only as good as the engine under the hood. We turn visual concepts into fast, secure, responsive websites with clean code optimized for speed, SEO, and mobile performance.",
      highlight: "Speed & SEO Optimized"
    },
    {
      number: "03",
      tag: "Growth Science",
      title: "Data Analytics",
      description:
        "Building a great website is only step one. We integrate advanced analytics to track user behavior and conversions—translating messy spreadsheets into clear, actionable insights for your marketing budget.",
      highlight: "Actionable ROI Insights"
    }
  ];

  const loopSteps = [
    {
      label: "1. Design",
      detail: "Designers craft pixel-perfect interfaces built around user psychology and brand clarity."
    },
    {
      label: "2. Build",
      detail: "Developers collaborate directly with designers to engineer fast, accessible, responsive code."
    },
    {
      label: "3. Measure",
      detail: "Analysts track real user behavior, traffic sources, and drop-off points in real time."
    },
    {
      label: "4. Optimize",
      detail: "Data insights feed straight back into design updates—creating a continuous growth engine."
    }
  ];

  return (
    <div className="about-page" ref={pageRef}>
      <Hero />

      {/* Section 1: Core Expertise */}
      <section className="about-section expertise-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Our Core Expertise</span>
            <h2>Three Things, Done Exceptionally Well</h2>
            <p className="section-subtitle">
              Instead of trying to be everything to everyone, we focus on the three pillars that drive real digital growth.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card reveal"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-tag">{service.tag}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="card-footer">
                  <span className="check-dot"></span>
                  <span>{service.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: The Gnetweb Advantage */}
      <section className="about-section advantage-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">The Gnetweb Advantage</span>
            <h2>The Intersection of Art and Science</h2>
            <p className="section-subtitle">
              Most agencies give you siloed teams that never talk. We connect every discipline into one continuous loop of building, measuring, and optimizing.
            </p>
          </div>

          <div className="loop-container reveal">
            <div className="loop-steps">
              {loopSteps.map((step, index) => (
                <button
                  key={index}
                  className={`loop-step-btn ${activeStep === index ? 'active' : ''}`}
                  onClick={() => setActiveStep(index)}
                >
                  {step.label}
                </button>
              ))}
            </div>
            <div className="loop-detail-box">
              <p>{loopSteps[activeStep].detail}</p>
            </div>
          </div>

          <div className="comparison-grid reveal">
            <div className="comparison-card muted">
              <h4>Typical Agencies</h4>
              <ul>
                <li>Designers who don’t understand code</li>
                <li>Developers who ignore visual aesthetics</li>
                <li>Analysts handing over messy spreadsheets</li>
                <li>Confusing tech jargon & hidden timelines</li>
              </ul>
            </div>

            <div className="comparison-card highlighted">
              <h4>Gnetweb Solutions</h4>
              <ul>
                <li>Designers & developers working hand-in-hand</li>
                <li>Pixel-perfect execution backed by clean code</li>
                <li>Plain-English insights tied directly to ROI</li>
                <li>Radical transparency from day one</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Founder Note & CTA */}
      <section className="about-section founder-section">
        <div className="container">
          <div className="founder-card reveal">
            <div className="founder-image-wrapper">
              <img src={teamImg} alt="Gnetweb Solutions Team" className="founder-img" />
            </div>

            <div className="founder-content">
              <span className="eyebrow">A Note From Our Leadership</span>
              <h2>Let’s Build Something Meaningful</h2>
              <p>
                Your digital presence should be your hardest working asset. Whether you need a complete ground-up website redesign or want to finally unlock the story hidden in your user data, Gnetweb Solutions is ready to step into the trenches with you.
              </p>
              <p>
                Let’s skip the formal pitch decks. Let’s grab a coffee or jump on a quick call and talk about where you want to take your business next.
              </p>

              <div className="founder-footer">
                <div className="signature-block">
                  <span className="warmly">Warmly,</span>
                  <strong className="ceo-title">CEO, Gnetweb Solutions</strong>
                </div>
                <Link to="/contact" className="cta-btn">
                  Book a Quick Call &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
