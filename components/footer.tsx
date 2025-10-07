import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/40 mt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © 2025 DevBlog. Sharing knowledge about .NET, microservices, and cloud architecture.
            </p>
          </div>
          
          <nav className="flex gap-8">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
