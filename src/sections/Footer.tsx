import { Link } from 'react-router'
import { Mail, Phone, Facebook, MessageCircle } from 'lucide-react'

const exploreLinks = [
  { label: 'Accueil', path: '/' },
  { label: 'Galerie', path: '/gallery' },
  { label: 'Culture', path: '/culture' },
  { label: 'Histoire', path: '/history' },
  { label: 'Chefferie', path: '/chiefdom' },
  { label: 'Contact', path: '/contact' },
]

const communityLinks = [
  { label: 'Les Origines', path: '/history' },
  { label: 'La Chefferie', path: '/chiefdom' },
  { label: 'Traditions', path: '/culture' },
  { label: 'Événements', path: '/culture' },
  { label: 'Projets', path: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-bamendou-dark text-bamendou-cream">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img
                src="/images/bamendou-emblem.png"
                alt="Emblème Bamendou"
                className="h-12 w-auto"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <span className="font-display text-2xl tracking-[0.05em] text-bamendou-cream">
                BAMENDOU
              </span>
            </Link>
            <p className="text-sm text-bamendou-sand/70 leading-relaxed max-w-[280px]">
              Un village, une histoire, une fierté — au cœur du pays Bamiléké.
            </p>
          </div>

          {/* Explorer */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-bamendou-sand/50 mb-5">
              Explorer
            </h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-bamendou-cream/70 hover:text-bamendou-terracotta transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-bamendou-sand/50 mb-5">
              La Communauté
            </h4>
            <ul className="space-y-3">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-bamendou-cream/70 hover:text-bamendou-terracotta transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-bamendou-sand/50 mb-5">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:contact@bamendou.org"
                className="flex items-center gap-2 text-sm text-bamendou-cream/70 hover:text-bamendou-terracotta transition-colors duration-200"
              >
                <Mail size={16} />
                contact@bamendou.org
              </a>
              <a
                href="tel:+237674147653"
                className="flex items-center gap-2 text-sm text-bamendou-cream/70 hover:text-bamendou-terracotta transition-colors duration-200"
              >
                <Phone size={16} />
                +237 674 147 653
              </a>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-bamendou-cream/20 flex items-center justify-center text-bamendou-cream/70 hover:text-bamendou-terracotta hover:border-bamendou-terracotta transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-bamendou-cream/20 flex items-center justify-center text-bamendou-cream/70 hover:text-bamendou-terracotta hover:border-bamendou-terracotta transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-bamendou-cream/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-bamendou-cream/40">
            &copy; 2025 Communauté Bamendou. Tous droits réservés.
          </p>
          <p className="text-xs text-bamendou-cream/40">
            Conçu avec fierté
          </p>
        </div>
      </div>
    </footer>
  )
}
