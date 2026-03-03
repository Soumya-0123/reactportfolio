import ProjectData from "./data/ProjectData";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-container">
        {ProjectData.map((project) => (
            
          <ProjectCard key={project.id} project={project} />
          
        ))}
      </div>
    </section>
  );
};

export default Projects;
