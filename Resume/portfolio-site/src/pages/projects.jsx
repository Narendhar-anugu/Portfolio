import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects(){
  return (
    <section>
      <h2 className="text-2xl font-semibold">Projects</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Selected work focusing on Power Platform, automation and modernization.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {projects.map(p=> <ProjectCard key={p.id} {...p} />)}
      </div>
    </section>
  )
}
