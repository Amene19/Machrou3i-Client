import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, BookOpen, TrendingUp } from 'lucide-react';
import { fetchFormations } from '../services/api';

const HomePage: React.FC = () => {
  const [formations, setFormations] = useState<any[]>([]);
  
    // Fetch formations data (server or mock based on env)
    useEffect(() => {
      fetchFormations()
        .then((data) => setFormations(data))
        .catch((error) => console.error("Error fetching formations:", error));
    }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-24 overflow-hidden">
  {/* Background overlay */}
  <div className="absolute inset-0 bg-black opacity-30"></div>

  {/* Animated background elements */}
  <div className="absolute inset-0 z-0">
    <div className="absolute w-32 h-32 bg-white bg-opacity-10 rounded-full top-1/4 left-1/4 animate-float"></div>
    <div className="absolute w-24 h-24 bg-white bg-opacity-10 rounded-full top-1/2 right-1/4 animate-float delay-1000"></div>
    <div className="absolute w-28 h-28 bg-white bg-opacity-10 rounded-full bottom-1/4 left-1/2 animate-float delay-2000"></div>
  </div>

  {/* Content */}
  <div className="container mx-auto px-4 relative z-10">
    <div className="max-w-3xl text-center mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
        Centre de Formation Social Spécialisé en Entrepreneuriat
      </h1>
      <p className="text-xl mb-8 animate-fade-in-up delay-100">
        Entrepreneur un jour, Entrepreneur toujours
      </p>
      <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up delay-200">
        <Link
          to="/formations"
          className="bg-white text-primary hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-all transform hover:scale-105"
        >
          Découvrir nos formations
        </Link>
        <Link
          to="/reservation"
          className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary px-6 py-3 rounded-md font-medium transition-all transform hover:scale-105"
        >
          Réserver maintenant
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* À Propos Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-dark mb-6">À Propos de Machrou3i Fi Bledi</h2>
              <p className="text-gray-700 mb-4">
                Machrou3i Fi bledi est une entreprise sociale de formation qui a pour objectif d'encourager les investissements et l'entrepreneuriat au Magreb notamment pour la diaspora.
              </p>
              <p className="text-gray-700 mb-4">
                Machrou3i Fi Bledi vise la promotion de l'entrepreneuriat, la création et le développement des entreprises sur tout le territoire de la Tunisie.
              </p>
              <p className="text-gray-700 mb-6">
                Par la promotion des compétences et des attitudes entrepreneuriales, le projet vise à permettre aux jeunes entrepreneurs de créer et de développer leurs propres entreprises et ce dans le but d'améliorer la compétitivité des entreprises.
              </p>
              <Link 
                to="/a-propos" 
                className="inline-flex items-center text-primary hover:underline font-medium"
              >
                En savoir plus <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Équipe Machrou3i Fi Bledi" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">Nos Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nous offrons une gamme complète de services pour soutenir les entrepreneurs à chaque étape de leur parcours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Formation */}
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:transform hover:scale-105">
              <BookOpen size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-bold text-dark mb-3">Formation</h3>
              <p className="text-gray-600 mb-4">
                Nous offrons une panoplie de formations d'aspect entrepreneurial animées par des enseignants et des coachs d'expérience. Les formations visent le lancement, la gestion et le développement des projets d'entreprises.
              </p>
              <Link 
                to="/formations" 
                className="inline-flex items-center text-primary hover:underline font-medium"
              >
                Voir les formations <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>

            {/* Conseil */}
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:transform hover:scale-105">
              <Users size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-bold text-dark mb-3">Conseil</h3>
              <p className="text-gray-600 mb-4">
                Nous offrons un accompagnement personnalisé pour la création, la gestion et le développement de vos projets. Avec passion et conviction, nous accompagnons votre réussite via l'empreinte d'experts du domaine.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center text-primary hover:underline font-medium"
              >
                Nous contacter <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>

            {/* Études de projets */}
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:transform hover:scale-105">
              <TrendingUp size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-bold text-dark mb-3">Études de projets</h3>
              <p className="text-gray-600 mb-4">
                Nous proposons l'élaboration des études de projet afin d'accroître les chances de réussite de vos futures entreprises et nous vous offrons l'assistance pour le financement et la réalisation.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center text-primary hover:underline font-medium"
              >
                En savoir plus <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Formations Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">Nos Formations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez nos formations spécialisées pour développer vos compétences entrepreneuriales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(formations.slice(0, 3)).map((f, idx) => (
              <div key={f?.id ?? idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src={f?.image || ""}
                  alt={f?.title || 'Formation'} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-2">{f?.title}</h3>
                  <p className="text-gray-600 mb-4">
                    {f?.description}
                  </p>
                  <Link 
                    to="/formations" 
                    className="inline-flex items-center text-primary hover:underline font-medium"
                  >
                    Détails <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link 
              to="/formations" 
              className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-colors inline-block"
            >
              Voir toutes nos formations
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">Ce que disent nos clients</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez les témoignages de nos clients qui ont bénéficié de nos services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" 
                  alt="Ahmed B." 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-dark">Ahmed B.</h4>
                  <p className="text-gray-500 text-sm">Entrepreneur, Tunis</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Grâce à la formation en création d'entreprise, j'ai pu lancer ma startup avec confiance. L'accompagnement personnalisé a été déterminant dans mon succès."
              </p>
              <div className="flex text-yellow-400 mt-4">
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" 
                  alt="Sonia M." 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-dark">Sonia M.</h4>
                  <p className="text-gray-500 text-sm">Fondatrice, Sousse</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Les formations en marketing digital m'ont permis de développer ma présence en ligne et d'attirer de nouveaux clients. Une expérience enrichissante!"
              </p>
              <div className="flex text-yellow-400 mt-4">
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" 
                  alt="Karim H." 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-dark">Karim H.</h4>
                  <p className="text-gray-500 text-sm">Investisseur, Sfax</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "L'étude de projet réalisée par Machrou3i Fi Bledi a été cruciale pour obtenir mon financement. Leur expertise est inestimable pour tout entrepreneur."
              </p>
              <div className="flex text-yellow-400 mt-4">
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
                <Award size={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à lancer votre projet entrepreneurial?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Réservez dès maintenant une formation et commencez votre parcours vers le succès entrepreneurial.
          </p>
          <Link 
            to="/reservation" 
            className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-md font-medium text-lg transition-colors inline-block"
          >
            Réserver une formation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;