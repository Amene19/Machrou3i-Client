import { Formation, SessionDate } from "../types";

export const mockFormations: Formation[] = [
  {
    id: 1,
    title: "Création d'entreprise",
    description:
      "Apprenez les étapes clés pour lancer votre entreprise avec succès.",
    duration: "4 semaines",
    participants: "Jusqu'à 25 participants",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
    category: "Entrepreneuriat",
  },
  {
    id: 2,
    title: "Marketing Digital",
    description:
      "Maîtrisez les fondamentaux du marketing digital pour booster votre visibilité.",
    duration: "3 semaines",
    participants: "Jusqu'à 30 participants",
    image:
      "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=1200&auto=format&fit=crop",
    category: "Marketing",
  },
  {
    id: 3,
    title: "Gestion Financière",
    description:
      "Pilotez la santé financière de votre projet et optimisez vos décisions.",
    duration: "2 semaines",
    participants: "Jusqu'à 20 participants",
    image:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1200&auto=format&fit=crop",
    category: "Finance",
  },
  {
    id: 4,
    title: "Business Plan Avancé",
    description:
      "Construisez un business plan convaincant pour investisseurs et banques.",
    duration: "3 semaines",
    participants: "Jusqu'à 20 participants",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
    category: "Entrepreneuriat",
  },
  {
    id: 5,
    title: "Vente et Négociation",
    description:
      "Techniques de vente modernes et stratégies de négociation gagnant-gagnant.",
    duration: "2 semaines",
    participants: "Jusqu'à 25 participants",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop",
    category: "Commercial",
  },
  {
    id: 6,
    title: "Marketing de Contenu",
    description:
      "Créez du contenu qui attire, engage et convertit vos audiences.",
    duration: "2 semaines",
    participants: "Jusqu'à 30 participants",
    image:
      "https://images.unsplash.com/photo-1485217988980-11786ced9454?q=80&w=1200&auto=format&fit=crop",
    category: "Marketing",
  },
  {
    id: 7,
    title: "E‑Commerce et Shopify",
    description:
      "Lancez et scalez une boutique en ligne performante avec Shopify.",
    duration: "3 semaines",
    participants: "Jusqu'à 30 participants",
    image:
      "https://images.unsplash.com/photo-1542831371-d531d36971e6?q=80&w=1200&auto=format&fit=crop",
    category: "Digital",
  },
  {
    id: 8,
    title: "Gestion de Projet Agile",
    description:
      "Scrum et Kanban pour piloter vos projets avec agilité et clarté.",
    duration: "2 semaines",
    participants: "Jusqu'à 22 participants",
    image:
      "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?q=80&w=1200&auto=format&fit=crop",
    category: "Management",
  },
];

export const mockSessions: SessionDate[] = [
  {
    id: 101,
    formationId: 1,
    date: new Date().toISOString(),
    availableSeats: 12,
    location: "Tunis",
  },
  {
    id: 102,
    formationId: 1,
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 9,
    location: "Sousse",
  },
  {
    id: 201,
    formationId: 2,
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 18,
    location: "Sfax",
  },
  {
    id: 301,
    formationId: 3,
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 7,
    location: "Tunis",
  },
  {
    id: 401,
    formationId: 4,
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 14,
    location: "Tunis",
  },
  {
    id: 501,
    formationId: 5,
    date: new Date(Date.now() + 17 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 20,
    location: "Sousse",
  },
  {
    id: 601,
    formationId: 6,
    date: new Date(Date.now() + 24 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 18,
    location: "Sfax",
  },
  {
    id: 701,
    formationId: 7,
    date: new Date(Date.now() + 31 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 16,
    location: "Tunis",
  },
  {
    id: 801,
    formationId: 8,
    date: new Date(Date.now() + 38 * 24 * 60 * 60 * 1000).toISOString(),
    availableSeats: 15,
    location: "Sfax",
  },
];


