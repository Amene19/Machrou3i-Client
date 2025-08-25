import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import logo from '../../public/mfb logo.jpg';


const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center mb-4">
            <img src={logo} alt="logo" className="h-12 w-auto" />
              <span className="ml-2 text-lg font-bold">Machrou3i Fi Bledi</span>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Centre de formation social spécialisé en entrepreneuriat, encourageant les investissements et l'entrepreneuriat au Maghreb.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="text-white hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" className="text-white hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" className="text-white hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary transition-colors">Accueil</Link>
              </li>
              <li>
                <Link to="/formations" className="text-gray-300 hover:text-primary transition-colors">Nos Formations</Link>
              </li>
              <li>
                <Link to="/reservation" className="text-gray-300 hover:text-primary transition-colors">Réserver une Formation</Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-gray-300 hover:text-primary transition-colors">À Propos de Nous</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-primary transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nos Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">Formation Entrepreneuriale</li>
              <li className="text-gray-300">Conseil en Création d'Entreprise</li>
              <li className="text-gray-300">Études de Projets</li>
              <li className="text-gray-300">Accompagnement Personnalisé</li>
              <li className="text-gray-300">Financement de Projets</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 text-primary flex-shrink-0 mt-1" />
                <span className="text-gray-300">SOCIAL SIS AU 20 AVENUE LOUIS BRAILLE, BELVÉDÈRE, 1002 TUNIS</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 text-primary flex-shrink-0" />
                <span className="text-gray-300">+216 21 478 364</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 text-primary flex-shrink-0" />
                <a href="mailto:contact@machrou3ifibledi.com" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  contact@machrou3ifibledi.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Machrou3i Fi Bledi. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;