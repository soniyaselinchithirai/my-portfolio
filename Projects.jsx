import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Organic Connect Website',
      description: 'A web platform connecting farmers directly with customers to promote organic products without intermediaries, featuring a user-friendly product browsing and purchasing interface.',
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      link: '#',
      github: 'https://github.com/soniyaselinchithirai',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Vision Crop AI',
      description: 'An AI-based system to detect crop diseases using image processing techniques. Incorporates a machine learning model built and trained for accurate disease prediction.',
      tags: ['Python', 'Machine Learning', 'Jupyter'],
      link: '#',
      github: 'https://github.com/soniyaselinchithirai',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Library Management System',
      description: 'A system built to manage book inventory, user records, and issue/return operations, including automated tracking of book availability and user transactions.',
      tags: ['C', 'SQL', 'Database'],
      link: '#',
      github: 'https://github.com/soniyaselinchithirai',
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-img-wrapper">
                <img src={project.image} alt={project.title} className="project-img" />
                <div className="project-overlay">
                  <div className="overlay-buttons">
                    <a href={project.link} className="btn-view" target="_blank" rel="noreferrer">Live Demo</a>
                    <a href={project.github} className="btn-view btn-github" target="_blank" rel="noreferrer">GitHub</a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Graphic Design Section */}
        <h2 className="section-title mt-huge">My Designs</h2>
        <div className="gallery-grid">
          {/* Replace these placeholder divs with actual images like: <img src="/logo1.png" alt="Logo" className="gallery-img"/> */}
          <div className="gallery-item"><img src="/spice-route.jpg" alt="Spice Route Logo" className="gallery-img" /></div>
          <div className="gallery-item"><img src="/tkwwu.jpg" alt="TKWWU Logo" className="gallery-img" /></div>
          <div className="gallery-item"><img src="/the-coffee-stop.png" alt="The Coffee Stop Poster" className="gallery-img" /></div>
          <div className="gallery-item"><img src="/cupcake-poster.png" alt="Cupcake Promotion Poster" className="gallery-img" /></div>
        </div>
      </div>
    </section>
  );
};

export default Projects;