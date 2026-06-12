interface ProjectCardProps {
  image: string
  title: string
  category: string
}

export function ProjectCard({ image, title, category }: ProjectCardProps) {
  return (
    <div className="group flex flex-col gap-4 cursor-pointer transition-transform duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="image-zoom-container aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <span className="font-body text-xs uppercase tracking-widest text-gold font-medium">
          {category}
        </span>
        <h3 className="font-display text-xl md:text-2xl text-charcoal transition-colors duration-300 group-hover:text-gold">
          {title}
        </h3>
      </div>
    </div>
  )
}
