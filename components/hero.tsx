"use client"

interface HeroProps {
  scrollToSection: (sectionId: string) => void
}

export default function Hero({ scrollToSection }: HeroProps) {
  return (
    <section id="home" className="min-h-screen pt-32 pb-20 px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium text-accent">Hi, welcome to my portfolio</p>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground text-balance">
              I create thoughtful digital experiences
            </h1>
          </div>

          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            I'm a UI/UX designer passionate about solving problems through intuitive design. With 5+ years of
            experience, I've helped startups and established companies create digital products that users love.
          </p>

          <div className="flex gap-4 pt-8">
            <button
              onClick={() => scrollToSection("work")}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors"
            >
              Get In Touch
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { number: "20+", label: "Projects Completed" },
            { number: "15+", label: "Happy Clients" },
            { number: "5+", label: "Years Experience" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <p className="text-4xl font-bold text-accent">{stat.number}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
