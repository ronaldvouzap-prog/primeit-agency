import { CheckCircle, Users, Zap, Clock } from 'lucide-react';

export default function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Users,
      title: 'Une équipe d\'experts passionnés et qualifiés',
    },
    {
      icon: Zap,
      title: 'Des solutions sur mesure et innovantes',
    },
    {
      icon: CheckCircle,
      title: 'Un accompagnement personnalisé',
    },
    {
      icon: Clock,
      title: 'Respect des délais et satisfaction garantie',
    },
    {
      icon: CheckCircle,
      title: 'Support technique disponible 24/7',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="section-accent mb-6">
              <p className="text-sm font-semibold text-primary-deep-blue uppercase tracking-wide">POURQUOI NOUS CHOISIR ?</p>
            </div>
            
            <h2 style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-4xl md:text-5xl mb-8 text-gray-900">
              L'excellence au cœur de tout ce que nous faisons
            </h2>

            {/* Reasons List */}
            <div className="space-y-4 mb-8">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <Icon className="w-6 h-6 text-primary-deep-blue" />
                    </div>
                    <p className="text-gray-700 font-medium">
                      {reason.title}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <button className="btn-primary inline-flex items-center gap-2">
              En savoir plus sur nous
              <span>→</span>
            </button>
          </div>

          {/* Right Content - Stats */}
          <div className="relative">
            {/* Background Image */}
            <div 
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{
                backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663504677567/LM4XgEh2s8Q9dtRkh2Piar/team-section-bg-mUrFzfDVz5NgWR5BTMk6Jv.webp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '400px',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>

            {/* Stats Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="stat-number">+200</p>
                  <p className="stat-label">Projets réalisés</p>
                </div>
                <div>
                  <p className="stat-number">+150</p>
                  <p className="stat-label">Clients satisfaits</p>
                </div>
                <div>
                  <p className="stat-number">+10</p>
                  <p className="stat-label">Formations disponibles</p>
                </div>
                <div>
                  <p className="stat-number">+5</p>
                  <p className="stat-label">Années d'expérience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
