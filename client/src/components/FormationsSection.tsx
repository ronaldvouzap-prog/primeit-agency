import { ArrowRight, Clock, Award } from 'lucide-react';

export default function FormationsSection() {
  const formations = [
    {
      icon: '🌐',
      title: 'Développement Web Complet',
      level: 'Débutant à Avancé',
      duration: '3 mois',
      description: 'Maîtrisez les technologies web modernes',
    },
    {
      icon: '📱',
      title: 'Développement Mobile (Flutter)',
      level: 'Débutant à Avancé',
      duration: '2 mois',
      description: 'Créez des applications mobiles natives',
    },
    {
      icon: '🔒',
      title: 'Cybersécurité Essentielle',
      level: 'Intermédiaire à Avancé',
      duration: '2 mois',
      description: 'Protégez vos systèmes informatiques',
    },
    {
      icon: '🎬',
      title: 'Montage Vidéo Professionnel',
      level: 'Débutant à Intermédiaire',
      duration: '2 mois',
      description: 'Produisez des vidéos de qualité professionnelle',
    },
  ];

  return (
    <section id="formations" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="section-accent mb-6">
            <p className="text-sm font-semibold text-primary-deep-blue uppercase tracking-wide">NOS FORMATIONS</p>
          </div>
          <h2 style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-4xl md:text-5xl mb-6 text-gray-900">
            Développez vos compétences, boostez votre avenir
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Des formations pratiques et certifiées dans les domaines du numérique pour étudiants, professionnels et entrepreneurs.
          </p>
        </div>

        {/* Formations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {formations.map((formation, index) => (
            <div
              key={index}
              className="service-card flex flex-col"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Icon */}
              <div className="text-4xl mb-4">
                {formation.icon}
              </div>

              {/* Title */}
              <h3 style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-lg mb-2 text-gray-900">
                {formation.title}
              </h3>

              {/* Level & Duration */}
              <div className="space-y-2 mb-4 flex-grow">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Award size={16} />
                  <span>{formation.level}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={16} />
                  <span>Durée : {formation.duration}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">
                {formation.description}
              </p>

              {/* Link */}
              <a href="#" className="inline-flex items-center gap-2 text-primary-deep-blue font-semibold hover:gap-3 transition-all duration-300 mt-auto">
                En savoir plus
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* View All Formations */}
        <div className="flex justify-center">
          <a href="#" className="inline-flex items-center gap-2 text-primary-deep-blue font-semibold hover:gap-3 transition-all duration-300 border-b-2 border-primary-deep-blue pb-1">
            Voir toutes nos formations
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
