export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2">
            <p className="font-semibold text-foreground">Alex Chen</p>
            <p className="text-sm text-muted-foreground">UI/UX Designer</p>
          </div>

          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Sitemap
            </a>
          </div>

          <p className="text-sm text-muted-foreground">© 2025 Alex Chen. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
