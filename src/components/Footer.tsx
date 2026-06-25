import Link from "next/link"
import { Music, Heart, Globe, ExternalLink, Radio, MessageCircle } from "lucide-react"

const footerLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
]

const socialLinks = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: MessageCircle, href: "#", label: "Community" },
  { icon: Radio, href: "#", label: "Radio" },
  { icon: ExternalLink, href: "#", label: "Blog" },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">Moodify</span>
            </Link>
            <p className="text-text-secondary text-sm max-w-md leading-relaxed">
              Discover the perfect music for every mood. Let AI create personalized
              playlists tailored to your emotions and preferences.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary hover:text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-300">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-300">
                  Community
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-300">
                  Status
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary">
            &copy; {new Date().getFullYear()} Moodify. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-primary" /> and AI
          </p>
        </div>
      </div>
    </footer>
  )
}
