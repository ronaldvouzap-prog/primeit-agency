import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-16 md:py-20">
      <div className="container">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663504677567/LM4XgEh2s8Q9dtRkh2Piar/primeit-logo-7Zrsqa4c3gdTjkkUjaoCEB.webp" 
                alt="PRIMEIT AGENCY" 
                className="h-8 w-8"
              />
              <span style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-lg text-white">
                PRIME<span className="text-primary-light-blue">IT</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Votre partenaire numérique de confiance au Cameroun. Nous construisons l'avenir avec la technologie.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary-light-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-light-blue transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-primary-light-blue transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-primary-light-blue transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Accueil</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">À propos</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Nos services</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Formations</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Nos services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Développement Web & Mobile</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Cybersécurité & Audits</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Graphisme & Design</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Maintenance & Installations</a></li>
              <li><a href="#" className="hover:text-primary-light-blue transition-colors">Montage Vidéo & Production</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contactez-nous</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 text-primary-light-blue" />
                <span>Yaoundé, Cameroun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-primary-light-blue" />
                <span>+237 6 95 02 26 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-primary-light-blue" />
                <span>contact@primeit-agency.cm</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm mb-4">
              Abonnez-vous pour recevoir nos actualités et offres.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-grow px-4 py-2 bg-gray-800 text-white placeholder-gray-500 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-light-blue"
              />
              <button className="px-4 py-2 bg-primary-light-blue text-white rounded-r-lg hover:bg-blue-600 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          {/* Hours */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Clock size={16} className="text-primary-light-blue" />
              <span>Lun - Ven : 08h - 18h</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {currentYear} PRIMEIT AGENCY. Tous droits réservés.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-light-blue transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-primary-light-blue transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
