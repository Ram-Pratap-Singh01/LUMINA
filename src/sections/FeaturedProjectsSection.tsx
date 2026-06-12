import { FadeIn } from '@/components/FadeIn'
import { StaggerContainer } from '@/components/StaggerContainer'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { UnderlineLink } from '@/components/UnderlineLink'
import { ProjectCard } from '@/components/ProjectCard'
import { siteContent } from '@/data/content'

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="bg-warm-white section-padding">
      <div className="container-lumina">
        {/* Header */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-4">
            <SectionLabel>Selected Work</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Featured Projects
            </h2>
            <GoldLine width="80px" />
          </div>
          <UnderlineLink href="#projects">See All Projects</UnderlineLink>
        </FadeIn>

        {/* Project cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
