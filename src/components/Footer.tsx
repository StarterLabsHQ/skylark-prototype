import { Twitter } from "lucide-react";

const footerLinks = [
  { label: "Discover", href: "/discover" },
  { label: "For Business", href: "/for-business" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold tracking-tight">Skylark</p>
            <p className="mt-1 text-sm text-gold">Made in Atlanta</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/70 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col gap-2 text-sm">
            <a
              href="https://twitter.com/skylarknova"
              className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter size={16} />
              @skylarknova
            </a>
            <a
              href="https://instagram.com/goskylark"
              className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter size={16} />
              @goskylark
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} Skylark. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
