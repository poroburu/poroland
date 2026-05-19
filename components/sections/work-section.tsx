import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/projects"

export function WorkSection() {
  return (
    <section
      id="work"
      className="w-full flex-1 py-8 md:py-16 lg:py-24 bg-background flex items-center"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="w-full">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-4">Work</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Latest projects — blockchain infrastructure, multichain signing and interop.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
