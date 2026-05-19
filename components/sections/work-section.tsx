import { ProjectCard } from "@/components/project-card"
import {
  contentWide,
  sectionContainer,
  sectionContent,
  sectionTitle,
  sectionTransition,
} from "@/lib/layout"
import { projects } from "@/lib/projects"

export function WorkSection() {
  return (
    <section id="work" className="w-full bg-background">
      <div className={sectionContainer}>
        <div className={`${contentWide} ${sectionTransition}`}>
          <h2 className={sectionTitle}>Work</h2>
        </div>
      </div>
      <div className={`${sectionContainer} ${sectionContent}`}>
        <div className={contentWide}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 2xl:gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
