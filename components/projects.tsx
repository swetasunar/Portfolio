"use client"

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "SaaSFlow Dashboard",
      category: "Product Design",
      description: "Complete redesign of analytics dashboard for a fintech startup",
      image: "/dashboard-interface-saas-product-design.jpg",
      tags: ["Design System", "Interaction Design", "User Research"],
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "Mobile Design",
      description: "End-to-end UX for a modern banking experience",
      image: "/mobile-banking-app-interface-clean-design.jpg",
      tags: ["Mobile", "User Testing", "Accessibility"],
    },
    {
      id: 3,
      title: "E-commerce Platform",
      category: "Web Design",
      description: "Reimagined shopping experience focusing on conversion",
      image: "/ecommerce-website-design-product-showcase.jpg",
      tags: ["E-commerce", "Conversion Optimization", "Prototyping"],
    },
    {
      id: 4,
      title: "Wellness App Redesign",
      category: "Product Design",
      description: "Modernized fitness tracking with social features",
      image: "/wellness-fitness-app-ui-design-interface.jpg",
      tags: ["Gamification", "Social Features", "Data Visualization"],
    },
  ]

  return (
    <section id="work" className="py-20 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 space-y-4">
          <p className="text-sm font-medium text-accent">Selected Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Projects I'm Proud Of</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg bg-muted mb-4 aspect-video">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-accent">{project.category}</p>
                    <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                  </div>
                  <svg
                    className="w-5 h-5 text-accent group-hover:translate-x-2 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
                <p className="text-muted-foreground">{project.description}</p>
                <div className="flex gap-2 pt-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs px-3 py-1 bg-background rounded-full text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
