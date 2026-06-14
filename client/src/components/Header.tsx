import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', href: '#' },
    { label: 'À propos', href: '#about' },
    { label: 'Nos services', href: '#services' },
    { label: 'Formations', href: '#formations' },
    { label: 'Réalisations', href: '#projects' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <nav className="container flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663504677567/LM4XgEh2s8Q9dtRkh2Piar/primeit-logo-7Zrsqa4c3gdTjkkUjaoCEB.webp" 
            alt="PRIMEIT AGENCY" 
            className="h-10 w-10"
          />
            <span style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-xl text-primary-deep-blue">
            PRIME<span className="text-primary-light-blue">IT</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-700 hover:text-primary-deep-blue transition-colors duration-300 font-medium text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA Button + Language Selector */}
        <div className="hidden md:flex items-center gap-4">
          <button className="btn-primary text-sm">
            Demander un devis
          </button>
          <button className="text-gray-600 hover:text-primary-deep-blue transition-colors">
            🇫🇷
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block text-gray-700 hover:text-primary-deep-blue transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button className="w-full btn-primary text-sm">
              Demander un devis
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
