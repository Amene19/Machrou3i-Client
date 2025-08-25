import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, ArrowRight } from 'lucide-react';
import { fetchFormations } from '../services/api';


const FormationsPage: React.FC = () => {
  // Liste des formations
  
  const [formations, setFormations] = useState<any[]>([]);

  // State for category filter
  const [categoryFilter, setCategoryFilter] = useState<string>('Toutes');

  // Fetch formations data (server or mock based on env)
  useEffect(() => {
    fetchFormations()
      .then((data) => setFormations(data))
      .catch((error) => console.error("Error fetching formations:", error));
  }, []);

  // Get unique categories after formations have been fetched
  const categories = ['Toutes', ...Array.from(new Set(formations.map(f => f.category)))];

  // Filter formations by category
  const filteredFormations = categoryFilter === 'Toutes' 
    ? formations 
    : formations.filter(f => f.category === categoryFilter);
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 relative overflow-hidden">
  <div className="container mx-auto px-4 relative z-10">
    <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">
      Nos Formations
    </h1>
    <p className="text-xl max-w-2xl mb-8 animate-fade-in-up delay-100">
      Découvrez notre catalogue de formations spécialisées pour développer vos compétences entrepreneuriales et réussir dans votre parcours professionnel.
    </p>
    <div className="animate-fade-in-up delay-200">
      <a
        href="#formations"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo(0, 400);
        }}
        className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
      >
        Explorer les formations
      </a>
    </div>
  </div>

  <div className="absolute inset-0 z-0">
    <div className="absolute w-24 h-24 bg-white bg-opacity-10 rounded-full top-1/4 left-1/4 animate-float"></div>
    <div className="absolute w-16 h-16 bg-white bg-opacity-10 rounded-full top-1/2 right-1/4 animate-float delay-1000"></div>
    <div className="absolute w-20 h-20 bg-white bg-opacity-10 rounded-full bottom-1/4 left-1/2 animate-float delay-2000"></div>
  </div>
</section>

      {/* Filtres et Liste des Formations */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filtres */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-dark mb-6">Filtrer par catégorie</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setCategoryFilter(category)}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    categoryFilter === category
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Liste des Formations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFormations.map((formation) => (
              <div 
                key={formation.id} 
                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <img 
                  src={formation.image} 
                  alt={formation.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-dark">{formation.title}</h3>
                    <span className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded">
                      {formation.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {formation.description}
                  </p>
                  <div className="flex flex-col space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Clock size={16} className="mr-2" />
                      <span>{formation.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users size={16} className="mr-2" />
                      <span>{formation.participants}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link 
                      to={`/reservation?formation=${formation.id}`} 
                      className="bg-primary text-white hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors"
                    >
                      Réserver
                    </Link>
                    <button className="text-primary hover:underline font-medium flex items-center">
                      Détails <ArrowRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message si aucune formation trouvée */}
          {filteredFormations.length === 0 && (
            <div className="text-center py-10">
              <p className="text-gray-600 text-lg">
                Aucune formation trouvée dans cette catégorie.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-dark mb-6">Vous ne trouvez pas ce que vous cherchez?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos besoins spécifiques en formation. Nous pouvons créer des programmes sur mesure pour votre entreprise.
          </p>
          <Link 
            to="/contact" 
            className="bg-primary text-white hover:bg-primary/90 px-8 py-4 rounded-md font-medium text-lg transition-colors inline-block"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FormationsPage;