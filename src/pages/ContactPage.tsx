import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { ContactFormData } from '../types';
import { submitContact } from '../services/api';



const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Le nom est requis";
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "L'email n'est pas valide";
    }
    
    if (!formData.subject.trim()) newErrors.subject = "Le sujet est requis";
    if (!formData.message.trim()) newErrors.message = "Le message est requis";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        await submitContact(formData);
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } catch (error: any) {
        console.error('Error submitting form:', error);
        setErrors({
          submit: 'Failed to send message. Please try again.'
        });
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 relative overflow-hidden">
  <div className="container mx-auto px-4 relative z-10">
    <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">
      Contactez-nous
    </h1>
    <p className="text-xl max-w-2xl mb-8 animate-fade-in-up delay-100">
      Nous sommes à votre écoute. N'hésitez pas à nous contacter pour toute question ou demande d'information.
    </p>
    <div className="animate-fade-in-up delay-200">
      <a
        href="#contact-form"
        onClick={(e) => {
          e.preventDefault();
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
            contactForm.scrollIntoView({ behavior: 'smooth' });
            }
        }}
        className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
      >
        Envoyer un message
        
      </a>
      
    </div>
  </div>

  <div className="absolute inset-0 z-0">
    <div className="absolute w-24 h-24 bg-white bg-opacity-10 rounded-full top-1/4 left-1/4 animate-float"></div>
    <div className="absolute w-16 h-16 bg-white bg-opacity-10 rounded-full top-1/2 right-1/4 animate-float delay-1000"></div>
    <div className="absolute w-20 h-20 bg-white bg-opacity-10 rounded-full bottom-1/4 left-1/2 animate-float delay-2000"></div>
  </div>
</section>

      {/* Contact Information and Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">Nos Coordonnées</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <MapPin size={24} className="text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Adresse</h3>
                    <p className="text-gray-600">
                      SOCIAL SIS AU 20 AVENUE LOUIS BRAILLE, BELVÉDÈRE, 1002 TUNIS
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone size={24} className="text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Téléphone</h3>
                    <p className="text-gray-600">+216 21 478 364</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail size={24} className="text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Email</h3>
                    <p className="text-gray-600">contact@machrou3ifibledi.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                <h3 className="text-xl font-bold text-dark mb-4">Horaires d'ouverture</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lundi - Vendredi:</span>
                    <span className="font-medium">9h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Samedi:</span>
                    <span className="font-medium">9h00 - 13h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dimanche:</span>
                    <span className="font-medium">Fermé</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                <h3 className="text-xl font-bold text-dark mb-4">Localisation</h3>
                <div className="h-64 bg-gray-200 rounded-lg overflow-hidden">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.4383883854424!2d10.1792!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd337f5e7ef543%3A0xd671924e714a0275!2s20%20Av.%20Louis%20Braille%2C%20Tunis!5e0!3m2!1sfr!2stn!4v1651234567890!5m2!1sfr!2stn" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation Machrou3i Fi Bledi"
                  ></iframe>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div id="contact-form">
              <h2 className="text-2xl font-bold text-dark mb-6">Envoyez-nous un message</h2>
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                      Nom complet*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                      Email*
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                      Sujet*
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.subject ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                      Message*
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.message ? 'border-red-500' : 'border-gray-300'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <button
                      type="submit"
                      className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-colors flex items-center"
                    >
                      Envoyer le message <Send size={16} className="ml-2" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-green-50 p-8 rounded-lg text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <Send size={32} className="text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-2">Message Envoyé!</h3>
                  <p className="text-gray-600 mb-4">
                    Merci de nous avoir contacté. Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        subject: '',
                        message: ''
                      });
                    }}
                    className="text-primary hover:underline font-medium"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Questions Fréquentes</h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-dark mb-2">Comment puis-je m'inscrire à une formation?</h3>
              <p className="text-gray-600">
                Vous pouvez vous inscrire à nos formations en utilisant notre page de réservation en ligne. Sélectionnez la formation qui vous intéresse, choisissez une date disponible et remplissez le formulaire d'inscription.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-dark mb-2">Quels sont les modes de paiement acceptés?</h3>
              <p className="text-gray-600">
                Nous acceptons les paiements par virement bancaire, carte de crédit ou en espèces à notre bureau. Les détails de paiement vous seront communiqués après la confirmation de votre réservation.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-dark mb-2">Proposez-vous des formations sur mesure pour les entreprises?</h3>
              <p className="text-gray-600">
                Oui, nous proposons des formations personnalisées adaptées aux besoins spécifiques de votre entreprise. Contactez-nous pour discuter de vos besoins et nous élaborerons un programme sur mesure.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-dark mb-2">Puis-je annuler ou reporter ma réservation?</h3>
              <p className="text-gray-600">
                Oui, vous pouvez annuler ou reporter votre réservation jusqu'à 7 jours avant la date de la formation sans frais. Pour toute annulation moins de 7 jours avant la formation, des frais peuvent s'appliquer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;