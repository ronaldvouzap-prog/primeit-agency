import { Code, Shield, Palette, Wrench, Video, Zap, ArrowRight } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: 'Développement Web & Mobile',
      description: 'Créez des applications web et mobiles performantes et scalables.',
      link: 'En savoir plus',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Cybersécurité & Audits',
      description: 'Protégez vos systèmes, audits de sécurité et mise en conformité.',
      link: 'En savoir plus',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: Palette,
      title: 'Graphisme & Design',
      description: 'Designs graphiques et designs modernes pour votre marque.',
      link: 'En savoir plus',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: Wrench,
      title: 'Maintenance & Installations',
      description: 'Installation et configuration de systèmes informatiques, caméras, etc.',
      link: 'En savoir plus',
      color: 'from-orange-400 to-orange-600',
    },
    {
      icon: Video,
      title: 'Montage Vidéo & Production',
      description: 'Effets spéciaux et production audiovisuelle professionnelle.',
      link: 'En savoir plus',
      color: 'from-pink-400 to-pink-600',
    },
    {
      icon: Zap,
      title: 'Et bien plus encore',
      description: 'Conseil, hébergement, formation sur mesure, etc.',
      link: 'En savoir plus',
      color: 'from-yellow-400 to-yellow-600',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="section-accent mb-6">
            <p className="text-sm font-semibold text-primary-deep-blue uppercase tracking-wide">NOS SERVICES</p>
          </div>
          <h2 style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-4xl md:text-5xl mb-6 text-gray-900">
            Des solutions numériques complètes adaptées à vos besoins
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            PRIMEIT AGENCY offre une gamme complète de services pour transformer votre entreprise digitalement.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-card group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-xl mb-3 text-gray-900">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Link */}
                <a href="#" className="inline-flex items-center gap-2 text-primary-deep-blue font-semibold hover:gap-3 transition-all duration-300">
                  {service.link}
                  <ArrowRight size={18} />
                </a>
              </div>
            );
          })}
        </div>

        {/* View All Services Button */}
        <div className="flex justify-end">
          <a href="#" className="inline-flex items-center gap-2 text-primary-deep-blue font-semibold hover:gap-3 transition-all duration-300 border-b-2 border-primary-deep-blue pb-1">
            Voir tous les services
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
