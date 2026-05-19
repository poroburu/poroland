import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BITCOIN_ORANGE } from "@/lib/constants"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const visibleLinkGroups = project.linkGroups.filter((group) => group.links.length > 0)

  return (
    <Card
      className={cn("h-full flex flex-col", project.featured && "border-l-4")}
      style={project.featured ? { borderLeftColor: BITCOIN_ORANGE } : undefined}
    >
      <CardHeader className="space-y-3 2xl:space-y-4">
        <div className="flex flex-wrap items-start gap-2 justify-between">
          <div className="flex items-center gap-3 2xl:gap-4">
            {project.logoSrc && (
              <Image
                src={project.logoSrc}
                alt={`${project.title} logo`}
                width={48}
                height={48}
                className="rounded-lg size-10 2xl:size-12"
              />
            )}
            <CardTitle className="text-2xl 2xl:text-3xl">{project.title}</CardTitle>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.featured && (
              <Badge
                variant="outline"
                className="border-orange-500 text-orange-600 dark:text-orange-400 2xl:text-sm"
              >
                Primary focus
              </Badge>
            )}
            {project.badge && (
              <Badge variant="secondary" className="2xl:text-sm">
                {project.badge}
              </Badge>
            )}
          </div>
        </div>
        <p className="text-sm 2xl:text-base text-muted-foreground">{project.role}</p>
        <CardDescription className="text-base 2xl:text-lg leading-relaxed">
          {project.oneLiner}
        </CardDescription>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <Badge key={tag} variant="outline" className="font-normal 2xl:text-sm">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-5 2xl:gap-6">
        {project.roadmap && (
          <div>
            <p className="text-xs 2xl:text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
              Roadmap
            </p>
            <ol className="flex flex-wrap items-center gap-2 text-sm 2xl:text-base">
              {project.roadmap.map((phase, index) => (
                <li key={phase} className="flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs 2xl:text-sm font-medium"
                    style={
                      project.featured
                        ? { backgroundColor: `${BITCOIN_ORANGE}22`, color: BITCOIN_ORANGE }
                        : undefined
                    }
                  >
                    {phase}
                  </span>
                  {index < project.roadmap!.length - 1 && (
                    <span className="text-muted-foreground" aria-hidden>
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
        <ul className="list-disc pl-5 space-y-2 text-sm 2xl:text-base text-muted-foreground">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {visibleLinkGroups.length > 0 && (
          <div className="space-y-4 mt-auto pt-2 border-t">
            {visibleLinkGroups.map((group) => (
              <div key={group.title}>
                <p className="text-xs 2xl:text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  {group.title}
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={link.hint}
                        className="text-sm 2xl:text-base font-medium hover:underline underline-offset-4"
                        style={project.featured ? { color: BITCOIN_ORANGE } : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
