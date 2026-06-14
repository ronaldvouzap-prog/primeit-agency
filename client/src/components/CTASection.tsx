import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663504677567/LM4XgEh2s8Q9dtRkh2Piar/cta-background-Zgf87D3qzeUkmMoCfz4mQP.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-900/90"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="text-5xl mb-6">
            💡
          </div>

          {/* Heading */}
          <h2 style={{ fontFamily: 'Poppins, sans-serif' }} className="font-bold text-4xl md:text-5xl text-white mb-6">
            Vous avez un projet en tête ?
          </h2>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
            Parlons-en dès aujourd'hui ! Transformons vos idées en réalité.
          </p>

          {/* CTA Button */}
          <button className="btn-primary inline-flex items-center gap-2 group text-lg px-8 py-4">
            Demander un devis
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Additional Info */}
          <p className="text-blue-100 text-sm mt-8">
            Réponse garantie dans les 24 heures
          </p>
        </div>
      </div>
    </section>
  );
}
