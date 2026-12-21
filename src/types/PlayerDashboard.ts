export interface Player {
  id: number;
  name: string;
  team: string;
  position: 'Portero' | 'Defensa' | 'Centrocampista' | 'Delantero';
  goals: number;
  assists: number;
  minutesPlayed: number;
  rating: number;
}

export const Players: Player[] = [
  {
    id: 1,
    name: 'Kylian Mbappé',
    team: 'Real Madrid',
    position: 'Delantero',
    goals: 28,
    assists: 9,
    minutesPlayed: 2450,
    rating: 8.7
  },
  {
    id: 2,
    name: 'Vinícius Júnior',
    team: 'Real Madrid',
    position: 'Delantero',
    goals: 19,
    assists: 12,
    minutesPlayed: 2200,
    rating: 8.5
  },
  {
    id: 3,
    name: 'Jude Bellingham',
    team: 'Real Madrid',
    position: 'Centrocampista',
    goals: 14,
    assists: 8,
    minutesPlayed: 2300,
    rating: 8.4
  },
  {
    id: 4,
    name: 'Thibaut Courtois',
    team: 'Real Madrid',
    position: 'Portero',
    goals: 0,
    assists: 0,
    minutesPlayed: 2700,
    rating: 8.1
  },
  {
    id: 5,
    name: 'Robert Lewandowski',
    team: 'Barcelona',
    position: 'Delantero',
    goals: 25,
    assists: 4,
    minutesPlayed: 2100,
    rating: 8.3
  },
  {
    id: 6,
    name: 'Lamine Yamal',
    team: 'Barcelona',
    position: 'Delantero',
    goals: 13,
    assists: 17,
    minutesPlayed: 2400,
    rating: 8.8
  },
  {
    id: 7,
    name: 'Pedri',
    team: 'Barcelona',
    position: 'Centrocampista',
    goals: 5,
    assists: 10,
    minutesPlayed: 2000,
    rating: 8.2
  },
  {
    id: 8,
    name: 'Raphinha',
    team: 'Barcelona',
    position: 'Delantero',
    goals: 18,
    assists: 11,
    minutesPlayed: 2150,
    rating: 8.6
  },
  {
    id: 9,
    name: 'Harry Kane',
    team: 'Bayern Munich',
    position: 'Delantero',
    goals: 30,
    assists: 8,
    minutesPlayed: 2500,
    rating: 8.9
  },
  {
    id: 10,
    name: 'Jamal Musiala',
    team: 'Bayern Munich',
    position: 'Centrocampista',
    goals: 12,
    assists: 10,
    minutesPlayed: 1900,
    rating: 8.5
  },
  {
    id: 11,
    name: 'Joshua Kimmich',
    team: 'Bayern Munich',
    position: 'Centrocampista',
    goals: 3,
    assists: 9,
    minutesPlayed: 2600,
    rating: 8.1
  },
  {
    id: 12,
    name: 'Manuel Neuer',
    team: 'Bayern Munich',
    position: 'Portero',
    goals: 0,
    assists: 1,
    minutesPlayed: 2400,
    rating: 7.9
  },
  {
    id: 13,
    name: 'Erling Haaland',
    team: 'Manchester City',
    position: 'Delantero',
    goals: 27,
    assists: 5,
    minutesPlayed: 2300,
    rating: 8.6
  },
  {
    id: 14,
    name: 'Phil Foden',
    team: 'Manchester City',
    position: 'Centrocampista',
    goals: 16,
    assists: 8,
    minutesPlayed: 2200,
    rating: 8.4
  },
  {
    id: 15,
    name: 'Kevin De Bruyne',
    team: 'Manchester City',
    position: 'Centrocampista',
    goals: 7,
    assists: 15,
    minutesPlayed: 1800,
    rating: 8.7
  },
  {
    id: 16,
    name: 'Rúben Dias',
    team: 'Manchester City',
    position: 'Defensa',
    goals: 2,
    assists: 1,
    minutesPlayed: 2500,
    rating: 7.8
  },
  {
    id: 17,
    name: 'Mohamed Salah',
    team: 'Liverpool',
    position: 'Delantero',
    goals: 24,
    assists: 13,
    minutesPlayed: 2400,
    rating: 8.8
  },
  {
    id: 18,
    name: 'Virgil van Dijk',
    team: 'Liverpool',
    position: 'Defensa',
    goals: 3,
    assists: 2,
    minutesPlayed: 2600,
    rating: 8.1
  },
  {
    id: 19,
    name: 'Alexis Mac Allister',
    team: 'Liverpool',
    position: 'Centrocampista',
    goals: 6,
    assists: 7,
    minutesPlayed: 2200,
    rating: 8.0
  },
  {
    id: 20,
    name: 'Bukayo Saka',
    team: 'Arsenal',
    position: 'Delantero',
    goals: 17,
    assists: 10,
    minutesPlayed: 2300,
    rating: 8.5
  },
  {
    id: 21,
    name: 'Martin Ødegaard',
    team: 'Arsenal',
    position: 'Centrocampista',
    goals: 8,
    assists: 11,
    minutesPlayed: 1900,
    rating: 8.2
  },
  {
    id: 22,
    name: 'William Saliba',
    team: 'Arsenal',
    position: 'Defensa',
    goals: 1,
    assists: 1,
    minutesPlayed: 2500,
    rating: 8.0
  },
  {
    id: 23,
    name: 'Cole Palmer',
    team: 'Chelsea',
    position: 'Centrocampista',
    goals: 21,
    assists: 9,
    minutesPlayed: 2250,
    rating: 8.7
  },
  {
    id: 24,
    name: 'Bruno Fernandes',
    team: 'Manchester United',
    position: 'Centrocampista',
    goals: 10,
    assists: 12,
    minutesPlayed: 2400,
    rating: 8.3
  },
  {
    id: 25,
    name: 'Son Heung-min',
    team: 'Tottenham',
    position: 'Delantero',
    goals: 16,
    assists: 6,
    minutesPlayed: 2100,
    rating: 8.2
  },
  {
    id: 26,
    name: 'Lautaro Martínez',
    team: 'Inter de Milán',
    position: 'Delantero',
    goals: 22,
    assists: 5,
    minutesPlayed: 2200,
    rating: 8.5
  },
  {
    id: 27,
    name: 'Federico Valverde',
    team: 'Real Madrid',
    position: 'Centrocampista',
    goals: 7,
    assists: 6,
    minutesPlayed: 2550,
    rating: 8.2
  },
  {
    id: 28,
    name: 'Antoine Griezmann',
    team: 'Atlético de Madrid',
    position: 'Delantero',
    goals: 15,
    assists: 8,
    minutesPlayed: 2100,
    rating: 8.4
  },
  {
    id: 29,
    name: 'Jan Oblak',
    team: 'Atlético de Madrid',
    position: 'Portero',
    goals: 0,
    assists: 0,
    minutesPlayed: 2600,
    rating: 8.0
  },
  {
    id: 30,
    name: 'Nicolò Barella',
    team: 'Inter de Milán',
    position: 'Centrocampista',
    goals: 4,
    assists: 8,
    minutesPlayed: 2300,
    rating: 8.1
  }
];
