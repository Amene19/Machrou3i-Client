import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ReservationFormData, SessionDate } from '../types';
import { fetchFormations, fetchSessions, submitReservation, submitProjectStudy } from '../services/api';


const ReservationPage: React.FC = () => {
  const location = useLocation();
  const [currentView, setCurrentView] = useState<'reservation' | 'projectStudy'>('reservation');
  const queryParams = new URLSearchParams(location.search);
  const preselectedFormationId = queryParams.get('formation') ? parseInt(queryParams.get('formation') as string) : null;
  const [formations, setFormations] = useState<any[]>([]);
  const [sessionDates, setSessionDates] = useState<any[]>([]);
  
  useEffect(() => {
    fetchFormations()
      .then((data) => setFormations(data))
      .catch((error) => console.error("Error fetching formations:", error));
  }, []);
  useEffect(() => {
    fetchSessions()
      .then((data) => setSessionDates(data))
      .catch((error) => console.error("Error fetching sessions:", error));
  }, []);
  // Liste des formations


  // États
  const [selectedFormation, setSelectedFormation] = useState<number | null>(preselectedFormationId);
  const [availableSessions, setAvailableSessions] = useState<SessionDate[]>([]);
  const [selectedSession, setSelectedSession] = useState<number | null>(null);
  const [formData, setFormData] = useState<ReservationFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    formationId: preselectedFormationId || 0,
    sessionId: 0,
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mettre à jour les sessions disponibles lorsque la formation sélectionnée change
  useEffect(() => {
    if (selectedFormation) {
      const sessions = sessionDates.filter(session => session.formationId === selectedFormation);
      setAvailableSessions(sessions);
      setSelectedSession(null);
      setFormData(prev => ({
        ...prev,
        formationId: selectedFormation,
        sessionId: 0
      }));
    } else {
      setAvailableSessions([]);
      setSelectedSession(null);
    }
  }, [selectedFormation]);

  // Mettre à jour le formulaire lorsque la session sélectionnée change
  useEffect(() => {
    if (selectedSession) {
      setFormData(prev => ({
        ...prev,
        sessionId: selectedSession
      }));
    }
  }, [selectedSession]);

  // Gérer les changements dans le formulaire
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Gérer la sélection de formation
  const handleFormationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const formationId = parseInt(e.target.value);
    setSelectedFormation(formationId || null);
  };

  // Gérer la sélection de session
  const handleSessionChange = (sessionId: number) => {
    setSelectedSession(sessionId);
  };

  // Valider le formulaire
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = "Le prénom est requis";
    if (!formData.lastName.trim()) newErrors.lastName = "Le nom est requis";
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "L'email n'est pas valide";
    }
    
    if (!formData.phone.trim()) newErrors.phone = "Le téléphone est requis";
    if (!formData.formationId) newErrors.formationId = "Veuillez sélectionner une formation";
    if (!formData.sessionId) newErrors.sessionId = "Veuillez sélectionner une session";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (validateForm()) {
      try {
        await submitReservation(formData);
        setIsSubmitted(true);
      } catch (error) {
        console.error("Erreur:", error);
      }
    }
  };
    


  // Formater la date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, 'dd MMMM yyyy', { locale: fr });
  };

  // Obtenir les détails de la formation sélectionnée
  const getSelectedFormationDetails = () => {
    if (!selectedFormation) return null;
    return formations.find(f => f.id === selectedFormation);
  };

  // Obtenir les détails de la session sélectionnée
  const getSelectedSessionDetails = () => {
    if (!selectedSession) return null;
    return sessionDates.find(s => s.id === selectedSession);
  };

  const formationDetails = getSelectedFormationDetails();
  const sessionDetails = getSelectedSessionDetails();

  // Define the state for project study form data, errors, and submission status
const [projectStudyFormData, setProjectStudyFormData] = useState({
  projectName: '',
  domain: '',
  email: '',
  phone: '',
  sessionId: '',
  sessionSelected: '',
  message: ''
});
const [projectStudyErrors, setProjectStudyErrors] = useState<Record<string, string>>({});
const [isProjectStudySubmitted, setIsProjectStudySubmitted] = useState(false);
const [selectedProjectStudySession, setSelectedProjectStudySession] = useState<string | null>(null);


// Handle input changes for the project study form
const handleProjectStudyInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  const { name, value } = e.target;
  setProjectStudyFormData(prev => ({
    ...prev,
    [name]: value
  }));
  if (name === 'sessionId') {
    setSelectedProjectStudySession(value); // Mettre à jour la session sélectionnée
  }
};

// Validate the project study form
const validateProjectStudyForm = () => {
  const newErrors: Record<string, string> = {};
  
  if (!projectStudyFormData.projectName.trim()) newErrors.projectName = "Le nom du projet est requis";
  if (!projectStudyFormData.domain.trim()) newErrors.domain = "Le domaine est requis";
  
  if (!projectStudyFormData.email.trim()) {
    newErrors.email = "L'email est requis";
  } else if (!/\S+@\S+\.\S+/.test(projectStudyFormData.email)) {
    newErrors.email = "L'email n'est pas valide";
  }
  
  if (!projectStudyFormData.phone.trim()) newErrors.phone = "Le téléphone est requis";
  if (!projectStudyFormData.sessionId.trim()) newErrors.sessionId = "Veuillez sélectionner une session"; // Validation de la session
  
  setProjectStudyErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


console.log(projectStudyFormData)
// Handle project study form submission
const handleProjectStudySubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (validateProjectStudyForm()) {
    try {
      await submitProjectStudy({
        ...projectStudyFormData,
        sessionId: selectedProjectStudySession || '',
      });
      setIsProjectStudySubmitted(true);
    } catch (error) {
      console.error("Erreur:", error);
    }
  }
};

// Calculate the next four Mondays
const getNextFourMondays = () => {
  const mondays = [];
  const today = new Date();
  let day = today.getDay();
  let nextMonday = new Date(today);
  nextMonday.setDate(today.getDate() + ((8 - day) % 7 || 7));

  for (let i = 0; i < 4; i++) {
    mondays.push(new Date(nextMonday));
    nextMonday.setDate(nextMonday.getDate() + 7);
  }

  return mondays;
};

const nextFourMondays = getNextFourMondays();
  

  return (
    <div>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 relative overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 z-0">
    <div className="absolute w-24 h-24 bg-white bg-opacity-10 rounded-full top-1/4 left-1/4 animate-float"></div>
    <div className="absolute w-16 h-16 bg-white bg-opacity-10 rounded-full top-1/2 right-1/4 animate-float delay-1000"></div>
    <div className="absolute w-20 h-20 bg-white bg-opacity-10 rounded-full bottom-1/4 left-1/2 animate-float delay-2000"></div>
  </div>

  {/* Content */}
  <div className="container mx-auto px-4 relative z-10">
    <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
      Réservation de Formation
    </h1>
    <p className="text-xl max-w-2xl mb-8 animate-fade-in-up delay-100">
      Réservez votre place pour l'une de nos formations spécialisées et développez vos compétences entrepreneuriales.
    </p>
    <div className="animate-fade-in-up delay-200">
      <a
        href="#reservation"
        onClick={(e) => {
          e.preventDefault();
            const contactForm = document.getElementById('res');
            if (contactForm) {
            contactForm.scrollIntoView({ behavior: 'smooth' });
            }
        }}
        className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
      >
        Réserver maintenant
      </a>
    </div>
  </div>
</section>
      <div id="res" className="flex justify-center space-x-4 mb-8 mt-8">
      <button
        className={`px-4 py-2 rounded-md font-medium transition-colors ${
      currentView === 'reservation' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
        }`}
        onClick={() => setCurrentView('reservation')}
      >
        Formulaire de Réservation
      </button>
      <button
        className={`px-4 py-2 rounded-md font-medium transition-colors ${
      currentView === 'projectStudy' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
        }`}
        onClick={() => setCurrentView('projectStudy')}
      >
        Etude de Projet
      </button>
    </div>
    {currentView === "reservation" && (
      <section className="py-16">
        {/* Formulaire de Réservation */}
        <div className="container mx-auto px-4">
          {!isSubmitted ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Formulaire */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-dark mb-6">Formulaire de Réservation</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Sélection de Formation */}
                  <div>
                    <label htmlFor="formationId" className="block text-gray-700 font-medium mb-2">
                      Formation*
                    </label>
                    <select
                      id="formationId"
                      name="formationId"
                      value={selectedFormation || ''}
                      onChange={handleFormationChange}
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.formationId ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Sélectionnez une formation</option>
                      {formations.map(formation => (
                        <option key={formation.id} value={formation.id}>
                          {formation.title}
                        </option>
                      ))}
                    </select>
                    {errors.formationId && (
                      <p className="text-red-500 text-sm mt-1">{errors.formationId}</p>
                    )}
                  </div>

                  {/* Sélection de Session */}
                  {selectedFormation && (
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Sessions disponibles*
                      </label>
                      {availableSessions.length > 0 ? (
                        <div className="space-y-3">
                          {availableSessions.map(session => (
                            <div 
                              key={session.id}
                              onClick={() => handleSessionChange(session.id)}
                              className={`border rounded-md p-4 cursor-pointer transition-colors ${
                                selectedSession === session.id 
                                  ? 'border-primary bg-primary/5' 
                                  : 'border-gray-200 hover:border-primary'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <div className="flex items-center">
                                  <Calendar size={20} className="text-primary mr-2" />
                                  <span className="font-medium">{formatDate(session.date)}</span>
                                </div>
                                <div className="flex items-center">
                                  <Users size={20} className="text-gray-500 mr-2" />
                                  <span className="text-gray-500">{session.availableSeats} places disponibles</span>
                                </div>
                              </div>
                              <div className="mt-2 text-gray-600">
                                <span>Lieu: {session.location}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500">Aucune session disponible pour cette formation.</p>
                      )}
                      {errors.sessionId && (
                        <p className="text-red-500 text-sm mt-1">{errors.sessionId}</p>
                      )}
                    </div>
                  )}

                  {/* Informations Personnelles */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-gray-700 font-medium mb-2">
                        Prénom*
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.firstName ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-gray-700 font-medium mb-2">
                        Nom*
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.lastName ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                        Téléphone*
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-gray-700 font-medium mb-2">
                      Entreprise (optionnel)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                      Message (optionnel)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    ></textarea>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-colors"
                    >
                      Réserver ma place
                    </button>
                  </div>
                </form>
              </div>

              {/* Résumé de la Réservation */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
                  <h3 className="text-xl font-bold text-dark mb-4">Résumé de votre réservation</h3>
                  
                  {formationDetails ? (
                    <div className="mb-6">
                      <h4 className="font-medium text-gray-700 mb-2">Formation sélectionnée</h4>
                      <div className="bg-white p-4 rounded-md border border-gray-200">
                        <p className="font-semibold text-primary">{formationDetails.title}</p>
                        <p className="text-gray-600 text-sm mt-1">{formationDetails.description}</p>
                        <div className="flex items-center text-gray-600 text-sm mt-2">
                          <Clock size={16} className="mr-2" />
                          <span>{formationDetails.duration}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-6">
                      <p className="text-gray-500">Veuillez sélectionner une formation</p>
                    </div>
                  )}

                  {sessionDetails ? (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Session sélectionnée</h4>
                      <div className="bg-white p-4 rounded-md border border-gray-200">
                        <div className="flex items-center text-gray-700">
                          <Calendar size={16} className="mr-2 text-primary" />
                          <span className="font-medium">{formatDate(sessionDetails.date)}</span>
                        </div>
                        <p className="text-gray-600 text-sm mt-2">Lieu: {sessionDetails.location}</p>
                        <p className="text-gray-600 text-sm mt-1">
                          Places disponibles: {sessionDetails.availableSeats}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-gray-500">Veuillez sélectionner une session</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-green-50 p-8 rounded-lg">
                <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-dark mb-4">Réservation Confirmée!</h2>
                <p className="text-gray-700 mb-6">
                  Merci pour votre réservation. Nous avons bien reçu votre demande pour la formation "{formationDetails?.title}".
                  Un email de confirmation a été envoyé à {formData.email}.
                </p>
                <div className="bg-white p-6 rounded-md border border-gray-200 text-left mb-6">
                  <h3 className="font-bold text-dark mb-3">Détails de votre réservation:</h3>
                  <p><span className="font-medium">Formation:</span> {formationDetails?.title}</p>
                  <p><span className="font-medium">Date:</span> {sessionDetails && formatDate(sessionDetails.date)}</p>
                  <p><span className="font-medium">Lieu:</span> {sessionDetails?.location}</p>
                  <p><span className="font-medium">Nom:</span> {formData.firstName} {formData.lastName}</p>
                </div>
                <p className="text-gray-600">
                  Notre équipe vous contactera prochainement pour confirmer les détails et le paiement.
                </p>
              </div>
            </div>
          )}
        </div>
        </section>
      )}
      
      {/* Project Study Form */}
       {currentView === 'projectStudy' && (
<section className="py-16">
  <div className="container mx-auto px-4">
    {!isProjectStudySubmitted ? (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulaire */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-dark mb-6">Etude de Projet</h2>
          
          <form onSubmit={handleProjectStudySubmit} className="space-y-6">
            {/* Informations du Projet */}
            <div>
              <label htmlFor="projectName" className="block text-gray-700 font-medium mb-2">
                Nom du Projet*
              </label>
              <input
                type="text"
                id="projectName"
                name="projectName"
                value={projectStudyFormData.projectName}
                onChange={handleProjectStudyInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                  projectStudyErrors.projectName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {projectStudyErrors.projectName && (
                <p className="text-red-500 text-sm mt-1">{projectStudyErrors.projectName}</p>
              )}
            </div>

            <div>
              <label htmlFor="domain" className="block text-gray-700 font-medium mb-2">
                Domaine*
              </label>
              <input
                type="text"
                id="domain"
                name="domain"
                value={projectStudyFormData.domain}
                onChange={handleProjectStudyInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                  projectStudyErrors.domain ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {projectStudyErrors.domain && (
                <p className="text-red-500 text-sm mt-1">{projectStudyErrors.domain}</p>
              )}
            </div>

            {/* Sélection de Session */}
            {/* Sélection de Session */}
<div>
  <label htmlFor="sessionId" className="block text-gray-700 font-medium mb-2">
    Sélectionnez une session*
  </label>
              <select
                id="sessionId"
                name="sessionId"
                value={selectedProjectStudySession || ''}
                onChange={handleProjectStudyInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                  projectStudyErrors.sessionId ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value={projectStudyFormData.sessionSelected}>{selectedProjectStudySession ? formatDate(selectedProjectStudySession) : "Sélectionnez une session"}</option>
                {nextFourMondays.map((monday, index) => (
                  <option key={index} value={monday.toISOString()}>
                    {formatDate(monday.toISOString())}
                  </option>
                ))}
              </select>
  {projectStudyErrors.sessionId && (
    <p className="text-red-500 text-sm mt-1">{projectStudyErrors.sessionId}</p>
  )}
</div>

            {/* Informations Personnelles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  Email*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={projectStudyFormData.email}
                  onChange={handleProjectStudyInputChange}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                    projectStudyErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {projectStudyErrors.email && (
                  <p className="text-red-500 text-sm mt-1">{projectStudyErrors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                  Téléphone*
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={projectStudyFormData.phone}
                  onChange={handleProjectStudyInputChange}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
                    projectStudyErrors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {projectStudyErrors.phone && (
                  <p className="text-red-500 text-sm mt-1">{projectStudyErrors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                Message (optionnel)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={projectStudyFormData.message}
                onChange={handleProjectStudyInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-colors"
              >
                Soumettre l'étude de projet
              </button>
            </div>
          </form>
        </div>

        {/* Résumé de l'Etude de Projet */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
            <h3 className="text-xl font-bold text-dark mb-4">Résumé de votre étude de projet</h3>
            
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-2">Session sélectionnée</h4>
              <div className="bg-white p-4 rounded-md border border-gray-200">
                <div className="flex items-center text-gray-700">
                  <Calendar size={16} className="mr-2 text-primary" />
                  <span className="font-medium">{selectedProjectStudySession ? formatDate(selectedProjectStudySession) : 'Aucune session sélectionnée'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : (
      <div className="text-center">
        <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-dark mb-4">Etude de projet soumise avec succès</h2>
        <p className="text-gray-600">Merci pour votre soumission. Nous vous contacterons bientôt.</p>
      </div>
    )}
  </div>
</section>
   )}
    </div>
  );
};

export default ReservationPage;