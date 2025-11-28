"use client"

export default function About() {
  const skills = [
    { category: "Design", items: ["UI/UX Design", "Prototyping", "Design Systems", "Wireframing"] },
    { category: "Tools", items: ["Figma", "Adobe XD", "Sketch", "Protopie"] },
    { category: "Methods", items: ["User Research", "Usability Testing", "Accessibility", "Interaction Design"] },
  ]

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-accent">About Me</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Designer & Problem Solver</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              With a background in psychology and design, I approach every project by deeply understanding user needs
              and behaviors. I believe great design isn't just beautiful—it's intuitive and purposeful.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently working as a Lead Product Designer, I mentor junior designers and establish design systems that
              scale across organizations.
            </p>

            <div className="pt-4">
              <a href="#" className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all">
                Download Resume
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid gap-6">
            {skills.map((skillGroup, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-semibold text-foreground mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, j) => (
                    <span key={j} className="px-3 py-1 bg-secondary text-foreground text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
