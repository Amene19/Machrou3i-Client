import React from 'react';
import { Users, Target, BookOpen, Building2, ArrowRight, Briefcase, Award, MapPin, Mail, Phone, MessageCircle } from 'lucide-react';


const Apropos: React.FC = () => {
    const stats = [
        { number: '6,620', label: 'Participants formés', icon: Users },
        { number: '389', label: 'Projets accompagnés', icon: Target },
        { number: '680', label: 'Formations en Tunisie', icon: BookOpen },
        { number: '71', label: 'Formations internationales', icon: Building2 },
      ];
    
      const values = [
        { title: 'Innovation Sociale', description: 'Nous enseignons la passion et lambition comme moteurs du développement.' },
        { title: 'Transparence', description: 'Nous collaborons à livre ouvert.' },
        { title: 'Engagement Nord-Sud', description: 'Nous créons des relations gagnant-gagnant.' },
        { title: 'Impact', description: 'Nous cherchons à avoir des effets positifs localement et globalement.' },
      ];
    
      const services = [
        { title: 'Formation', description: 'Présentielle et en ligne, couvrant divers aspects de lentrepreneuriat et du management.' },
        { title: 'Études de Projet', description: 'Élaboration de business plans, études de faisabilité, assistance à la recherche de financement.' },
        { title: 'Accompagnement', description: 'Suivi personnalisé des entrepreneurs et des porteurs de projet.' },
        { title: 'Consulting', description: 'Conseils spécialisés pour les entreprises et les institutions.' },
      ];
      

      const galleryImages = [
        {
          url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          title: 'Séance de formation'
        },
        {
          url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          title: 'Collaboration d\'équipe'
        },
        {
          url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          title: 'Mentoring'
        },
        {
          url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          title: 'Analyse de projet'
        },
        {
          url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          title: 'Réunion stratégique'
        },
        {
          url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          title: 'Workshop entrepreneurial'
        }
      ];
      return (
        <div className="min-h-screen bg-accent">
          {/* Hero Section */}
          <section className="relative h-[60vh] bg-gradient-to-r from-primary to-secondary">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
                alt="Hero background"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative h-full container mx-auto px-4 flex items-center">
              <div className="max-w-3xl text-white">
                <h1 className="text-5xl font-bold mb-6">Machrou3i Fi Bledi</h1>
                <p className="text-xl mb-8 leading-relaxed">
                  Une entreprise sociale dédiée à la formation, à l'accompagnement et à l'assistance des futurs entrepreneurs au Maghreb, en Afrique et en Europe.
                </p>
              </div>
            </div>
          </section>
    
          {/* Stats Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-6 rounded-lg bg-white hover:shadow-lg transition-shadow">
                    <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                    <p className="text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
    
          {/* About Section */}
          <section className="py-16 bg-accent">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2">
                  <img 
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Team collaboration"
                    className="rounded-xl shadow-2xl"
                  />
                </div>
                <div className="md:w-1/2">
                  <h2 className="text-3xl font-bold text-dark mb-6">Notre Histoire</h2>
                  <p className="text-dark mb-6 leading-relaxed">
                    Créée en 2015 à Tunis, Machrou3i Fi Bledi vise à promouvoir l'entrepreneuriat et la création d'entreprises sur tout le territoire tunisien et au-delà. Par la formation et l'accompagnement, nous permettons aux jeunes entrepreneurs de développer des projets solides et pérennes.
                  </p>
                  
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-dark mb-12">Notre Galerie</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="group relative h-64 overflow-hidden rounded-xl shadow-lg transition-transform duration-300 hover:-translate-y-2"
              >
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white p-6 font-medium text-lg">{image.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    
          {/* Services Section */}
          <section className="py-16 bg-accent">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-dark mb-12">Nos Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {services.map((service, index) => (
                  <div key={index} className="p-6 bg-white rounded-lg hover:shadow-lg transition-shadow">
                    <Briefcase className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-3 text-dark">{service.title}</h3>
                    <p className="text-dark/70">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
    
          {/* Values Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-dark mb-12">Nos Valeurs</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <div key={index} className="p-6 bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                    <Award className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-3 text-dark">{value.title}</h3>
                    <p className="text-dark/70">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
                    
            {/* Contact Section */}
          
            <section className="py-16 bg-accent">
              <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-dark mb-6">Contactez-Nous</h2>
                <p className="text-dark/70 text-center mb-8">Si vous avez des questions, n'hésitez pas à nous contacter.</p>
              </div>
            </section>
        </div>
      )
}

export default Apropos;