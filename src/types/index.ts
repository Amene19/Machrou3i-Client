// Types pour les formations
export interface Formation {
  id: number;
  title: string;
  description: string;
  duration: string;
  participants: string;
  image: string;
  category: string;
}

// Types pour les sessions de formation
export interface SessionDate {
  id: number;
  formationId: number;
  date: string;
  availableSeats: number;
  location: string;
}

// Types pour les formulaires
export interface ReservationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  formationId: number;
  sessionId: number;
  message: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Types pour les utilisateurs (pour une future implémentation d'authentification)
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  role: 'admin' | 'user';
} 

// Mock data types
export interface ProjectStudyPayload {
  projectName: string;
  domain: string;
  email: string;
  phone: string;
  sessionId: string;
  message: string;
}