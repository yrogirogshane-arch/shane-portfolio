import ProjectCard from '../components/ProjectCard'

function Projects() {
  return (
    <section>
      <h1>My Projects</h1>
      <div className="card-grid">
        <ProjectCard
          title="LaundryLink"
          description="A laundry shop order tracker with 6 screens, designed as a sketch, wireframe and mockup."
          tech="UI/UX Prototyping"
        />
        <ProjectCard
          title="My Portfolio Website"
          description="A personal portfolio with 4 pages and navigation built using React Router."
          tech="React, TypeScript, CSS"
        />
        <ProjectCard
          title="Student Records Database"
          description="A database that stores student information, using tables, keys and JOIN queries."
          tech="SQL, MySQL"
        />
      </div>
    </section>
  )
}

export default Projects