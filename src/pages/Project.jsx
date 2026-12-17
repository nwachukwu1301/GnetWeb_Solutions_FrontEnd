import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import './styles/Projects.css';

// Replace these filenames with your exact image filenames in ./img/
import letsTalkImg from './img/letstalk.png';
// import gnetBizImg from './img/gnetbiz.png';

const projectsData = [
  {
    id: 1,
    title: "LET'S TALK",
    category: "UI/UX & Web Development",
    filterTag: "Web Development",
    subtitle: "Biblical-Based Counselling & Mentorship Platform",
    image: letsTalkImg,
    summary:
      "A solution-based web platform built to help individuals—especially young people and men—navigate real-life challenges through accessible, biblical-based counselling and live agent support.",
    challenge:
      "People seeking guidance needed a welcoming, low-friction digital space where they could share their situation privately and connect quickly with a counsellor.",
    solution:
      "We designed a warm, reassuring user interface paired with a structured intake questionnaire, interactive hero slider, and a direct 'Chat With Our Agent' workflow.",
    highlights: [
      "Interactive Onboarding Questionnaire",
      "Direct Live Agent Chat Integration",
      "Responsive, Welcoming UI/UX Design"
    ],
    techStack: ["React", "CSS3", "Interactive Forms", "Responsive UI"],
    impactMetric: "Streamlined Client Intake & Support"
  },
  {
    id: 2,
    title: "GNETBIZ",
    category: "Web App & Data Analytics",
    filterTag: "Data Analytics",
    subtitle: "SME Lead Generation & Business Growth Platform",
    image: null, // Uncomment gnetBizImg above and replace null with gnetBizImg
    summary:
      "An all-in-one growth platform engineered to help small and medium-scale business owners attract customers, follow up on leads, generate more sales, and monitor performance from one dashboard.",
    challenge:
      "Many local SMEs lose potential customers due to scattered follow-ups, lack of lead tracking, and zero visibility into their sales pipeline.",
    solution:
      "We built a clean, conversion-focused SaaS platform featuring secure user authentication (Login/Register), lead capture workflows, and growth analytics tools.",
    highlights: [
      "Customer & Lead Management Pipeline",
      "Automated Follow-Up & Sales Tracking",
      "Real-Time Business Growth Monitoring"
    ],
    techStack: ["React", "SaaS Architecture", "Lead Analytics", "Cloud Hosting"],
    impactMetric: "Built to Maximize SME Sales & Retention"
  }
];

const categories = ["All", "UI/UX Design", "Web Development", "Data Analytics"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const pageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = pageRef.current?.querySelectorAll('.reveal') || [];
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter(
          (project) =>
            project.filterTag === activeFilter ||
            project.category.includes(activeFilter)
        );

  return (
    <div className="projects-page" ref={pageRef}>
      <Hero />

      <section className="projects-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Our Portfolio</span>
            <h2>Real Solutions. Measurable Impact.</h2>
            <p className="section-subtitle">
              Explore how Gnetweb Solutions blends thoughtful UI/UX design, clean web engineering, and actionable data to solve real-world problems.
            </p>
          </div>

          <div className="filter-bar reveal" role="tablist" aria-label="Project categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="project-card reveal"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="project-image-box">
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" />
                  ) : (
                    <div className="project-image-fallback">
                      <span>{project.title}</span>
                    </div>
                  )}
                  <span className="project-category-badge">{project.category}</span>
                </div>

                <div className="project-body">
                  <span className="project-subtitle">{project.subtitle}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>

                  <div className="tech-tags">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <span className="impact-label">{project.impactMetric}</span>
                    <button
                      type="button"
                      className="view-case-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      Case Study &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-cta-section">
        <div className="container">
          <div className="projects-cta-box reveal">
            <div>
              <span className="eyebrow">Start Your Project</span>
              <h2>Have an Idea You Want to Bring to Life?</h2>
              <p>
                Whether you need a customer-generating SME platform like GnetBiz or a custom service portal, let’s build it together.
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              Let’s Talk About Your Project &rarr;
            </Link>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              &times;
            </button>

            {selectedProject.image && (
              <div className="modal-image">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>
            )}

            <div className="modal-details">
              <span className="eyebrow">{selectedProject.category}</span>
              <h2 id="modal-project-title">{selectedProject.title}</h2>
              <p className="modal-sub">{selectedProject.subtitle}</p>

              <div className="modal-grid">
                <div>
                  <h4>The Challenge</h4>
                  <p>{selectedProject.challenge}</p>
                </div>
                <div>
                  <h4>Our Solution</h4>
                  <p>{selectedProject.solution}</p>
                </div>
              </div>

              <h4>Key Features Delivered</h4>
              <ul className="modal-highlights">
                {selectedProject.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="modal-footer">
                <Link
                  to="/contact"
                  className="btn-primary"
                  onClick={() => setSelectedProject(null)}
                >
                  Build Something Similar &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
