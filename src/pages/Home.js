import React from 'react';
import './Home.css';

const skills = [
  { category: 'Languages', items: ['C', 'Python', 'MATLAB'] },
  { category: 'Design', items: ['SolidWorks', 'AutoCAD', 'Graphic Design'] },
  { category: 'CS Coursework', items: ['Data Structures', 'Design & Analysis of Algorithms', 'Deep Neural Networks', 'Machine Learning', 'Social Computing'] },
];

const researchInterests = [
  {
    icon: '◈',
    title: 'Interior Architecture & Design',
    desc: 'Intersection of computational tools and spatial design — using AutoCAD and SolidWorks to simulate and plan real-world environments.',
  },
  {
    icon: '◉',
    title: 'Machine Learning Systems',
    desc: 'Exploring neural networks and ML models to solve real-world classification and prediction problems.',
  },
  {
    icon: '◎',
    title: 'Risk & Information Systems',
    desc: 'Dynamic information systems that continuously assess, score, and respond to operational threats in real-time.',
  },
  {
    icon: '◇',
    title: 'Circular Economy & Sustainability',
    desc: 'Marketplace models that incentivize reuse, recycling, and sustainable consumption patterns.',
  },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Background grid */}
      <div className="bg-grid" aria-hidden="true" />

      {/* ──────── HERO ──────── */}
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-left animate-fade-up">
            <div className="hero-tag delay-1 animate-fade-up">
              <span className="tag-dot" />
              B.Tech Computer Science · Mahindra University
            </div>

            <h1 className="hero-name delay-2 animate-fade-up">
               Anirvesh
              <br />
              <em>Naidu</em>
            </h1>

            <p className="hero-bio delay-3 animate-fade-up">
              A computer science undergraduate at Mahindra University with a passion for building systems that matter —
              from intelligent ML pipelines to thoughtfully designed physical spaces.
              National-level Abacus champion turned software thinker.
            </p>

            <div className="hero-cta delay-4 animate-fade-up">
              <a href="mailto:anirvesh@example.com" className="btn-primary">
                Get In Touch
                <span className="btn-arrow">→</span>
              </a>
              <a href="#about" className="btn-ghost">
                Learn More
              </a>
            </div>
          </div>

          <div className="hero-right delay-3 animate-fade-up">
            <div className="profile-frame">
             
              
              { <img src={require('../assets/profile.jpeg')} alt="M Anirvesh Naidu" className="profile-photo" /> }
             
            </div>
          </div>
        </div>

        <div className="hero-divider">
          <span>↓</span>
        </div>
      </section>

      {/* ──────── ABOUT ──────── */}
      <section className="section" id="about">
        <div className="section-inner">
          <div className="section-header animate-fade-up">
            <span className="section-tag">// about me</span>
            <h2 className="section-title">Who I Am</h2>
          </div>

          <div className="about-grid">
            <div className="about-text animate-fade-up delay-1">
              <p>
                I'm Anirvesh — a Third-year Computer Science student at Mahindra University, Hyderabad.
                I blend technical curiosity with a designer's eye, having worked on everything from
                information systems monitoring risk in real time, to interior design and layout mapping
                at Alturima Infra PVT LYD.
              </p>
              <p>
                I was the national-level Abacus champion and have represented RIDS and GNFC football clubs.
                Outside academics, I'm drawn to graphic designing and interior architecture — disciplines
                that share the same core principle: making complex things feel effortlessly clear.
              </p>
              <p>
                Currently in my 5th semester with a CGPA of 7.4, actively looking for internship opportunities
                where I can bring computational thinking and design sensibility to real-world problems.
              </p>
            </div>

            <div className="about-details animate-fade-up delay-2">
              <div className="detail-card">
                <h3 className="detail-heading">Personal Details</h3>
                <ul className="detail-list">
                  <li>
                    <span className="detail-label">Name</span>
                    <span className="detail-value">M Anirvesh Naidu</span>
                  </li>
                  <li>
                    <span className="detail-label">Phone</span>
                    <span className="detail-value">+91 83098 69545</span>
                  </li>
                  <li>
                    <span className="detail-label">Personal Email</span>
                    <span className="detail-value">anirvesh@gmail.com</span>
                  </li>
                  <li>
                    <span className="detail-label">College Email</span>
                    <span className="detail-value">se23ucse242@mahindrauniversity.edu.in</span>
                  </li>
                  <li>
                    <span className="detail-label">University</span>
                    <span className="detail-value">Mahindra University</span>
                  </li>
                  <li>
                    <span className="detail-label">Program</span>
                    <span className="detail-value">B.Tech CSE (Aug 2023 – Present)</span>
                  </li>
                  <li>
                    <span className="detail-label">Location</span>
                    <span className="detail-value">Hyderabad, India</span>
                  </li>
                  <li>
                    <span className="detail-label">Sports</span>
                    <span className="detail-value">Football · Cricket · Badminton</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── EDUCATION TIMELINE ──────── */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header animate-fade-up">
            <span className="section-tag">// education</span>
            <h2 className="section-title">Academic Background</h2>
          </div>

          <div className="timeline">
            <div className="timeline-item animate-fade-up delay-1">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-date">Aug 2023 – Present</span>
                <h3>B.Tech in Computer Science</h3>
                <p className="timeline-org">Mahindra University, Hyderabad</p>
                <p className="timeline-detail">CGPA: 7.4 / 10 (till 5th semester)</p>
                <div className="timeline-courses">
                  {['Data Structures', 'DAA', 'Deep Neural Networks', 'Machine Learning', 'Social Computing'].map(c => (
                    <span key={c} className="course-tag">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="timeline-item animate-fade-up delay-2">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-date">June 2021 – May 2023</span>
                <h3>Intermediate (SSC)</h3>
                <p className="timeline-org">FIITJEE Junior College, Saifabad</p>
                <p className="timeline-detail">Percentage: 88.7%</p>
              </div>
            </div>

            <div className="timeline-item animate-fade-up delay-3">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-date">May 2020 – June 2021</span>
                <h3>10th Grade (CBSE)</h3>
                <p className="timeline-org">Army Public School, RK Puram</p>
                <p className="timeline-detail">Percentage: 89%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── RESEARCH INTERESTS ──────── */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header animate-fade-up">
            <span className="section-tag">// research interests</span>
            <h2 className="section-title">What I Explore</h2>
          </div>

          <div className="research-grid">
            {researchInterests.map((r, i) => (
              <div key={r.title} className={`research-card animate-fade-up delay-${i + 1}`}>
                <span className="research-icon">{r.icon}</span>
                <h3 className="research-title">{r.title}</h3>
                <p className="research-desc">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── SKILLS ──────── */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header animate-fade-up">
            <span className="section-tag">// skills</span>
            <h2 className="section-title">What I Work With</h2>
          </div>

          <div className="skills-grid">
            {skills.map((group, i) => (
              <div key={group.category} className={`skill-group animate-fade-up delay-${i + 1}`}>
                <h3 className="skill-category">{group.category}</h3>
                <div className="skill-pills">
                  {group.items.map(skill => (
                    <span key={skill} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── EXPERIENCE ──────── */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header animate-fade-up">
            <span className="section-tag">// experience</span>
            <h2 className="section-title">Work Experience</h2>
          </div>

          <div className="exp-card animate-fade-up delay-1">
            <div className="exp-header">
              <div>
                <h3 className="exp-role">Design & Layout Intern</h3>
                <p className="exp-org">Alturima Infra PVT LYD</p>
              </div>
              <span className="exp-date">Jun 2025 – Aug 2025</span>
            </div>
            <ul className="exp-bullets">
              <li>Worked on Interior Design and Layout mapping for real-world construction projects</li>
              <li>Supervised implementation of design plans from blueprint to execution</li>
              <li>Applied AutoCAD and SolidWorks to draft and review floor plans</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ──────── ACHIEVEMENTS ──────── */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header animate-fade-up">
            <span className="section-tag">// achievements</span>
            <h2 className="section-title">Awards & Achievements</h2>
          </div>

          <div className="achieve-grid">
            <div className="achieve-card animate-fade-up delay-1">
              <span className="achieve-icon">🏆</span>
              <div>
                <h3>Abacus National Level Champion</h3>
                <p>Competed and won at the national level in Abacus, demonstrating exceptional numerical computation speed and accuracy.</p>
              </div>
            </div>
            <div className="achieve-card animate-fade-up delay-2">
              <span className="achieve-icon">⚽</span>
              <div>
                <h3>Football – RIDS & GNFC Clubs</h3>
                <p>Represented both RIDS Football Club and GNFC Football Club in competitive league matches.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── FOOTER ──────── */}
      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-name">M Anirvesh Naidu</p>
          <p className="footer-note">Built with React · Mahindra University · 2025</p>
        </div>
      </footer>
    </div>
  );
}
