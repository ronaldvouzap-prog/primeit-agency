import { ArrowRight, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-24 pb-16 md:pb-24 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663504677567/LM4XgEh2s8Q9dtRkh2Piar/hero-background-m86hNFJebuNwteJkvZGve6.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
              <span className="text-xs font-semibold">🇨🇲 Agence numérique au Cameroun</span>
            </div>

            {/* Main Heading */}
            <h1 style={{ fontFamily: 'Poppins, sans-serif' }} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              PRIMEIT AGENCY,<br />
              votre partenaire<br />
              <span className="text-primary-light-blue">numérique</span> de confiance
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed max-w-lg">
              Nous accompagnons les entreprises et particuliers dans leur transformation numérique grâce à des services innovants et des formations de qualité.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="btn-primary inline-flex items-center justify-center gap-2 group">
                Découvrir nos services
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary inline-flex items-center justify-center gap-2 bg-white/10 border-white text-white hover:bg-white/20">
                Explorer nos formations
                <span>📚</span>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              {/* Avatars */}
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 border-2 border-white flex items-center justify-center text-white font-bold text-sm"
                  >
                    {i}
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div>
                <p className="font-semibold">+200 clients satisfaits</p>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm ml-2">4.8/5</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Decorative Element */}
          <div className="hidden md:block relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-3xl backdrop-blur-sm border border-white/10"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
