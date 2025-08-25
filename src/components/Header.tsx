import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../../public/logo.png';


const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="logo" className="h-12 w-auto" />
            <span className="ml-2 text-xl font-bold text-primary">Machrou3i Fi Bledi</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-dark hover:text-primary font-medium transition-colors">
              Accueil
            </Link>
            <Link to="/a-propos" className="text-dark hover:text-primary font-medium transition-colors">
              A propos
            </Link>
            <Link to="/formations" className="text-dark hover:text-primary font-medium transition-colors">
              Formations
            </Link>
            <Link to="/reservation" className="text-dark hover:text-primary font-medium transition-colors">
              Réservation
            </Link>
            <Link to="/contact" className="text-dark hover:text-primary font-medium transition-colors">
              Contact
            </Link>
           
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-dark focus:outline-none" 
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-4">
            <Link 
              to="/" 
              className="block text-dark hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link 
              to="/formations" 
              className="block text-dark hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Formations
            </Link>
            <Link 
              to="/reservation" 
              className="block text-dark hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Réservation
            </Link>
            <Link 
              to="/contact" 
              className="block text-dark hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link 
              to="/a-propos" 
              className="block text-dark hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              À Propos
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;