"use client"

import type React from "react"

import { useState } from "react"

interface ContactProps {
  scrollToSection: (sectionId: string) => void
}

export default function Contact({ scrollToSection }: ContactProps) {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setEmail("")
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 px-6 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-sm font-medium text-accent">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold">Let's Work Together</h2>
          <p className="text-lg opacity-90 leading-relaxed">
            Have a project in mind? I'd love to hear about it. Drop me a message and let's create something amazing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg bg-primary-foreground text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="w-full px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            {submitted ? "Message Sent! 🎉" : "Send Message"}
          </button>
        </form>

        <div className="pt-12 flex justify-center gap-6">
          {[
            { icon: "𝕏", label: "Twitter", href: "#" },
            { icon: "in", label: "LinkedIn", href: "#" },
            { icon: "⚙", label: "Dribbble", href: "#" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              className="w-12 h-12 rounded-full border border-primary-foreground flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-colors"
              title={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
