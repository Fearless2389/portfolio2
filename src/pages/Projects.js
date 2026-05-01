import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    number: '01',
    title: 'Continuous Risk Management System',
    org: 'Mahindra University',
    period: 'Jan 2026 – Apr 2026',
    status: 'Completed',
    statusColor: 'green',
    description:
      'An information system built to continuously monitor organizational threats in real-time. The system employs a dynamic risk scoring mechanism that evaluates incoming data streams and triggers predefined workflows for risk assessment, treatment, and escalation.',
    highlights: [
      'Developed information system to continuously monitor threats',
      'Implemented dynamic risk scoring based on real-time data',
      'Designed workflows for risk assessment and treatment',
      'Built notification triggers for high-severity risk events',
    ],
    tags: ['Python', 'Risk Analysis', 'Information Systems', 'Real-time Data'],
    github: 'https://github.com/your-username/continuous-risk-management',
    color: 'accent',
  },
  {
    id: 2,
    number: '02',
    title: 'Circular Marketplace Economy',
    org: 'Mahindra University',
    period: 'Jan 2026 – Apr 2026',
    status: 'Completed',
    statusColor: 'green',
    description:
      'A marketplace platform concept designed to promote sustainable consumption by encouraging reuse and recycling. The platform proposes an incentive structure that rewards users for listing pre-owned goods and reduces friction in peer-to-peer circular transactions.',
    highlights: [
      'Worked on a project focused on promoting reuse and recycling',
      'Proposed a marketplace concept to encourage circular consumption',
      'Designed user flow for listing, discovering, and exchanging goods',
      'Researched economic incentive structures for sustainable behaviour',
    ],
    tags: ['Sustainability', 'Marketplace Design', 'UX Research', 'Economics'],
    github: 'https://github.com/your-username/circular-marketplace',
    color: 'blue',
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="projects-page">
      <div className="bg-grid" aria-hidden="true" />

      {/* Header */}
      <div className="projects-header">
        <div className="projects-header-inner">
          <span className="section-tag animate-fade-up">// projects</span>
          <h1 className="projects-title animate-fade-up delay-1">Things I've Built</h1>
          <p className="projects-subtitle animate-fade-up delay-2">
            A collection of academic and personal projects. Click GitHub to explore the code.
          </p>
        </div>
      </div>

      {/* Projects list */}
      <div className="projects-list-wrapper">
        <div className="projects-inner">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`project-card animate-fade-up delay-${i + 1} ${hovered === project.id ? 'is-hovered' : ''} accent-${project.color}`}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Card top bar */}
              <div className="card-topbar">
                <span className="card-number">{project.number}</span>
                <span className={`card-status status-${project.statusColor}`}>
                  <span className="status-dot-small" />
                  {project.status}
                </span>
              </div>

              <div className="card-body">
                <div className="card-main">
                  <div className="card-meta">
                    <span className="card-org">{project.org}</span>
                    <span className="card-sep">·</span>
                    <span className="card-period">{project.period}</span>
                  </div>

                  <h2 className="card-title">{project.title}</h2>
                  <p className="card-desc">{project.description}</p>

                  <ul className="card-highlights">
                    {project.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>

                  <div className="card-tags">
                    {project.tags.map(tag => (
                      <span key={tag} className="card-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="card-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-btn"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    View on GitHub
                    <span className="ext-arrow">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* More projects note */}
      <div className="projects-footer">
        <div className="projects-inner">
          <div className="more-projects animate-fade-up">
            <p>More projects coming soon — find everything on GitHub</p>
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              className="github-profile-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              github.com/your-username
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-name">M Anirvesh Naidu</p>
          <p className="footer-note">Built with React · Mahindra University · 2025</p>
        </div>
      </footer>
    </div>
  );
}
