import React from "react";

function Projects() {
  const projectList = [
    { title: "Portfolio Website", description: "Personal portfolio built with React.", link: "#" },
    { title: "Todo App", description: "Task management app using React.", link: "#" },
    { title: "Weather App", description: "Shows current weather using API.", link: "#" },
    { title: "Blog Platform", description: "A simple blog using React and Node.js.", link: "#" },
  ];

  return (
    <section>
      <h2 style={{ fontSize: "36px", marginBottom: "30px" }}>Projects</h2>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;